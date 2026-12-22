#!/bin/bash
# Priz tipi fotoğrafları: foto/priz/<tip>.webp (480x240; solda fiş, sağda priz). Sahip ve lisanslar vt.kaynak.js PRZ_K dizisinde.
# Ham dosyalar Wikimedia Commons'tan (22.12.2026), kopyası /mnt/project-files/urun-site/priz-gorsel/ham3
# Kullanım: bash kaynak/rehber/priz-gorsel.sh <ham klasörü> <depo>
H="$1"; O="$2/foto/priz"; G=$(mktemp -d); mkdir -p "$O"
# kare <dosya> <kırpma> <çıktı> [d]: parçayı 240x240 kareye beyaz zeminle sığdırır; d = kareyi boşluksuz doldurur
kare(){ convert "$H/$1.png" -crop "$2" +repage -background white -flatten -resize "240x240${4:+^}" -gravity center -extent 240x240 "$3"; }
cift(){ kare "$2" "$3" "$G/1.png" $6; kare "$4" "$5" "$G/2.png" $7; convert "$G/1.png" "$G/2.png" +append -strip -quality 84 "$O/$1.webp"; }
cift a a0 300x300+355+35 a0 285x285+0+110 d d
cift b b0 275x275+0+0 b0 170x275+283+0
cift c c0 275x280+0+0 c0 279x280+280+0
cift d d0 235x270+0+0 d0 247x270+250+0
cift e e0 585x654+0+0 e0 690x654+590+0 d d
cift f f0 344x344+86+0 f0 368x344+432+0 d d
cift g g0 381x400+0+0 g0 360x400+440+0 d d
cift i i0 275x279+0+0 i0 279x279+280+0
cift j j0 751x751+75+0 j1 1280x1288+0+0 d d
cift l l0 270x250+0+0 l0 269x250+280+0
cift m m0 272x234+0+0 m0 275x234+278+0
cift n n0 900x960+130+0 n1 225x225+0+0 d d
ls -la "$O"/*.webp | awk '{print $5,$9}'
