const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const { chromium } = require(process.env.H3_TEST_PLAYWRIGHT || 'playwright');

const port = 18785;
const base = `http://127.0.0.1:${port}`;
const studio = base + '/extensions/h3_studio/index.html';
const fl = 'pika_h3_flex_turbo_8step_hd_fl2va.safetensors';
const ref = 'pika_h3_flex_turbo_8step_hd_ref2va.safetensors';
const revision = 'a'.repeat(40);
const expected = (adapter, refine, sparse) => ({
  adapter, refine, sparse, steps: adapter ? 8 : 20,
  method: 'native', profile: 'original', sampler: adapter ? 'euler' : 'res_multistep',
});

async function openStudio(browser, {adapters=[fl,ref], refine=true, sparse=true, updateState='current', updateStatus='idle', firstInventoryFails=false, firstCapabilitiesFail=false}={}) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => localStorage.setItem('h3studio.notice.recommended-video.2.18.0', 'seen'));
  let inventoryRequests=0;
  await page.route('**/h3_studio/loras', route => {
    inventoryRequests++;
    if(firstInventoryFails&&inventoryRequests===1)return route.fulfill({status:503});
    return route.fulfill({json:{items:adapters}});
  });
  await page.route('**/h3_studio/readiness', async route => {
    const response = await route.fetch();
    const json = await response.json();
    json.nodes.LoraLoaderModelOnly = true;
    await route.fulfill({response,json});
  });
  let capabilityRequests=0;
  await page.route('**/h3_studio/lab/capabilities', async route => {
    capabilityRequests++;
    if(firstCapabilitiesFail&&capabilityRequests===1)return route.fulfill({status:503});
    const response = await route.fetch();
    const json = {
      ...await response.json(),
      refine_ready: refine,
      sparse_attention_ready: sparse,
      sampling_options: {samplers:['euler','res_multistep'], schedulers:['simple']},
    };
    await route.fulfill({response,json});
  });
  await page.route('**/h3_studio/updates/status', route => route.fulfill({json:{state:updateStatus}}));
  await page.route('**/h3_studio/updates/check', route => updateState==='offline'
    ? route.fulfill({status:503,json:{error:'GitHub unavailable'}})
    : route.fulfill({json:{state:updateState, current:revision, target:'b'.repeat(40)}}));
  await page.goto(studio);
  if(firstInventoryFails)await page.waitForFunction(() => !state.projectLoading && state.recommendedVideoDefaultsPending && $('loraList').textContent.includes('unavailable'));
  else if(firstCapabilitiesFail)await page.waitForFunction(() => !state.projectLoading && state.recommendedVideoDefaultsPending && state.lorasLoaded && !state.labCapabilitiesLoaded);
  else await waitForReady(page);
  return {page,errors};
}

async function waitForReady(page) {
  await page.waitForFunction(() => state.lorasLoaded && !state.projectLoading && !state.recommendedVideoDefaultsPending);
}

function currentSelection(page) {
  return page.evaluate(() => {
    const spec = selectionSpec();
    return {
      adapter: spec.loras.find(item => item.enabled)?.name || '',
      refine: spec.enable_refine,
      sparse: !!spec.sparse_attention?.enabled,
      steps: spec.steps,
      method: spec.render_method,
      profile: spec.model_profile,
      sampler: spec.sampling.sampler_name || H3Configuration.defaults.sampler_name,
    };
  });
}

async function run() {
  const server = spawn(process.env.H3_TEST_PYTHON || 'python',[path.join(__dirname,'cpu_fixture.py'),String(port)],{stdio:['ignore','ignore','pipe'],windowsHide:true});
  let stderr = '';
  server.stderr.on('data', chunk => stderr += chunk);
  let browser;
  try {
    for (let attempt=0; attempt<100; attempt++) {
      try { if ((await fetch(base+'/system_stats')).ok) break; } catch {}
      if (attempt===99) throw Error('CPU fixture did not start');
      await new Promise(resolve => setTimeout(resolve,100));
    }
    browser = await chromium.launch();
    const full = await openStudio(browser);
    assert.deepEqual(await currentSelection(full.page), expected(fl,true,true));

    await full.page.locator('#estimates').getByRole('button',{name:/Near 720p/}).click();
    const graph = await full.page.evaluate(() => H3GraphBuilder.buildGraph({
      ...currentRenderSpec(), compiled_prompt: 'A painted cup on a wooden table.'
    }, {}, state.labCapabilities));
    assert.equal(graph['8'].inputs.steps,8);
    assert.deepEqual([graph['6'].inputs.width,graph['6'].inputs.height],[1280,704]);
    assert.ok(Object.values(graph).some(node => node.class_type==='BlockSparseAttention'));
    assert.ok(Object.values(graph).some(node => node.class_type==='MinimaxH3LatentUpscaler3D'));

    const notice = full.page.locator('.h3-release-notice');
    await notice.waitFor({state:'visible'});
    assert.match(await notice.textContent(),/2\.18\.1 recommends Near 720p/);
    await notice.getByRole('button',{name:'See setup'}).click();
    const updateCopy = await full.page.locator('#h3UpdatesDialog').innerText();
    assert.match(updateCopy,/Near 720p \(1280 × 704\)/);
    assert.match(updateCopy,/Original quality with Pika Flex Turbo 8-step HD and Enable Refine/);
    await full.page.locator('#h3UpdatesDialog').getByRole('button',{name:'Close'}).click();
    await notice.getByRole('button',{name:'Dismiss'}).click();

    await full.page.locator('[data-mode=refs]').click();
    assert.deepEqual(await currentSelection(full.page), expected(ref,true,true));
    await full.page.evaluate(() => {
      H3StudioUX.revealControl($('pikaAcceleration'));
      H3StudioUX.revealControl($('enableSparseAttention'));
    });
    await full.page.locator('#pikaAcceleration').selectOption('');
    await full.page.locator('#enableSparseAttention').uncheck();
    await full.page.evaluate(() => H3VideoTabState.prepareReload());
    await full.page.reload();
    await waitForReady(full.page);
    assert.deepEqual(await currentSelection(full.page), expected('',true,false));
    await full.page.waitForFunction(() => document.getElementById('h3UpdatesButton').dataset.state === 'current');
    assert.equal(await notice.isVisible(),false);
    await full.page.evaluate(() => newWorkingScene());
    await waitForReady(full.page);
    assert.deepEqual(await currentSelection(full.page), expected(fl,true,true));

    const reduced = await openStudio(browser,{refine:false,sparse:false,updateState:'available'});
    assert.deepEqual(await currentSelection(reduced.page), expected(fl,false,false));
    await reduced.page.locator('[data-update-badge]').waitFor({state:'visible'});
    const missing = await openStudio(browser,{adapters:[ref],updateStatus:'completed',updateState:'offline'});
    assert.deepEqual(await currentSelection(missing.page), expected('',false,false));
    await missing.page.locator('.h3-release-notice').waitFor({state:'visible'});
    await missing.page.locator('[data-mode=refs]').click();
    assert.deepEqual(await currentSelection(missing.page), expected(ref,true,true));
    await missing.page.locator('[data-mode=text]').click();
    assert.deepEqual(await currentSelection(missing.page), expected('',false,false));
    await missing.page.locator('[data-mode=refs]').click();
    assert.deepEqual(await currentSelection(missing.page), expected(ref,true,true));
    const delayed = await openStudio(browser,{firstInventoryFails:true,updateStatus:'completed',updateState:'available'});
    await delayed.page.locator('.h3-release-notice').waitFor({state:'visible'});
    await delayed.page.locator('[data-update-badge]').waitFor({state:'visible'});
    await delayed.page.evaluate(() => H3VideoTabState.prepareReload());
    await delayed.page.reload();
    await waitForReady(delayed.page);
    assert.deepEqual(await currentSelection(delayed.page), expected(fl,true,true));
    const capabilityRetry = await openStudio(browser,{firstCapabilitiesFail:true});
    await capabilityRetry.page.evaluate(() => H3VideoTabState.prepareReload());
    await capabilityRetry.page.reload();
    await waitForReady(capabilityRetry.page);
    assert.deepEqual(await currentSelection(capabilityRetry.page), expected(fl,true,true));
    for (const opened of [full,reduced,missing,delayed,capabilityRetry]) assert.deepEqual(opened.errors,[]);
    assert.deepEqual(await (await fetch(base+'/__captured')).json(),[]);
    console.log('PASS: recommended graph, capability fallback, mode change, saved settings, new scene, and update notices. No GPU work.');
  } catch(error) {
    console.error(error.stack);
    if(stderr) console.error(stderr);
    process.exitCode=1;
  } finally {
    if(browser) await browser.close();
    server.kill();
  }
}

if(require.main===module) run();
module.exports = run;
