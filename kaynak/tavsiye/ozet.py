#!/usr/bin/env python3
"""Ülke sayfasında pasaportun kendi devletinin uyarısı için kısa veri: veri/tavsiye-ozet.json. Depo kökünde: python3 kaynak/tavsiye/ozet.py
Seviye kuralı ve metinler tavsiye modülüyle aynıdır (kaynak/tavsiye/template.html). tavsiyeler.json değişince yeniden çalıştırılır."""
import json, re
J = json.load(open('kaynak/tavsiye/tavsiyeler.json', encoding='utf-8')); T = open('kaynak/tavsiye/template.html', encoding='utf-8').read()
AD = {'uk': {'tr': 'Birleşik Krallık seyahat tavsiyesi', 'en': 'UK travel advice', 'de': 'Britischer Reisehinweis', 'fr': 'Conseils aux voyageurs du Royaume-Uni', 'nl': 'Brits reisadvies', 'es': 'Aviso de viaje del Reino Unido', 'it': 'Avviso di viaggio del Regno Unito', 'ru': 'Рекомендация Великобритании', 'ar': 'نصيحة السفر البريطانية', 'zh': '英国旅行建议', 'ja': '英国の渡航情報'},
      'de': {'tr': 'Almanya seyahat uyarısı', 'en': 'German travel advice', 'de': 'Hinweis des Auswärtigen Amts', 'fr': 'Conseils aux voyageurs de l’Allemagne', 'nl': 'Duits reisadvies', 'es': 'Aviso de viaje de Alemania', 'it': 'Avviso di viaggio della Germania', 'ru': 'Рекомендация Германии', 'ar': 'نصيحة السفر الألمانية', 'zh': '德国旅行建议', 'ja': 'ドイツの渡航情報'},
      'ca': {'tr': 'Kanada seyahat tavsiyesi', 'en': 'Canadian travel advice', 'de': 'Kanadischer Reisehinweis', 'fr': 'Conseils aux voyageurs du Canada', 'nl': 'Canadees reisadvies', 'es': 'Aviso de viaje de Canadá', 'it': 'Avviso di viaggio del Canada', 'ru': 'Рекомендация Канады', 'ar': 'نصيحة السفر الكندية', 'zh': '加拿大旅行建议', 'ja': 'カナダの渡航情報'}}
m = {}
for l in AD['uk']:
    b = T[re.search(r'^%s:\{pn:' % l, T, re.M).start():]; L = re.search(r'\bL:\{(.*?)\}, reg:"([^"]*)"', b)
    m[l] = dict(re.findall(r'(\w+):"([^"]*)"', L.group(1))); m[l]['reg'] = L.group(2); m[l].pop('recon')
    for g in AD: m[l][g] = AD[g][l]
CA = ['normal', 'caution', 'noness', 'donot']; UK = {'A': 'donot', 'Am': 'most', 'E': 'noness', 'Em': 'noness', 'P': 'parts', '': 'none'}
u = {}
for i, v in sorted(J['ulkeler'].items()):
    x = {}
    if v.get('uk'): x['uk'] = [UK[v['uk'][0]], 0, v['uk'][1], v['uk'][2]]
    if v.get('de'): x['de'] = ['donot' if v['de'][0] else 'parts' if v['de'][1] else 'none', 0, v['de'][2]]
    if v.get('ca'): x['ca'] = [CA[v['ca'][0]], v['ca'][1], v['ca'][2], v['ca'][3]]
    if x: u[i] = x
json.dump({'kontrol': J['son_kontrol'], 'm': m, 'u': u}, open('veri/tavsiye-ozet.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(u), 'ülke')
