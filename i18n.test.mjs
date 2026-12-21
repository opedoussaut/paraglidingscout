import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {tr,translateReason} from './dist/i18n.mjs';

test('all three UI languages preserve the meaning of weather and safety labels',()=>{
  assert.equal(tr('À examiner','fr'),'À examiner');
  assert.equal(tr('À examiner','en'),'To review');
  assert.equal(tr('À examiner','es'),'Por revisar');
  assert.match(tr('Outil de préparation uniquement.','en'),/Planning tool only/);
  assert.match(tr('Outil de préparation uniquement.','es'),/planificación/);
  assert.equal(tr('Vent moyen hors seuil','en'),'Mean wind outside threshold');
  assert.equal(tr('Vent moyen hors seuil','es'),'Viento medio fuera de umbral');
  assert.equal(translateReason('Vent moyen hors seuil · Rafales hors seuil'),'Vent moyen hors seuil · Rafales hors seuil');
});
test('localised HTML fragments retain markup and functional identifiers',()=>{
  const options='<option value="all">France entière</option><option value="metro">Métropole & Corse</option>';
  assert.equal(tr(options,'en'),'<option value="all">All of France</option><option value="metro">Mainland France & Corsica</option>');
  assert.equal(tr(options,'es'),'<option value="all">Toda Francia</option><option value="metro">Francia continental y Córcega</option>');
  assert.equal(tr('  Analysés  ','en'),'  Analysés  '); // no guessed keys or substitutions
  assert.equal(tr(' décollages FFVL · ','es'),' despegues FFVL · ');
});
test('three labelled wing selectors are present and start from the same app',()=>{
  const html=readFileSync(new URL('./dist/index.html',import.meta.url),'utf8');
  for(const [lang,label] of [['fr','Français'],['en','English'],['es','Español']]){
    assert.match(html,new RegExp(`data-language="${lang}" title="${label}" aria-label="${label}"`));
    assert.match(html,new RegExp(`id="wing-${lang}"`));
  }
  assert.match(html,/src="app\.js"/);
});
