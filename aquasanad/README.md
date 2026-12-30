# AquaSanad

**Support you can lean on** | سندك في مزرعتك

A record book for fish ponds, tanks and aquaria: water quality, feed, medication, deaths, growth samples and the fish or shrimp in each unit, with GPS positions, QR labels, red buttons with tips when a value is outside the limits, a step by step health check, health advice with a dose calculator, and feeding, stocking and sampling advice for marine and freshwater fish. English and Arabic. Installs on Android and iPhone from a web page and works without internet.

## Put it online with GitHub Pages

1. Sign in at github.com and create a new repository, for example `fish-units`. Choose **Public** (GitHub Pages needs a paid plan for private repositories).
2. Choose **uploading an existing file**, drag in everything inside this folder, including the `img` folder, and all the `.js` files, then **Commit changes**.
3. Open **Settings**, then **Pages**. Under **Branch** choose `main` and `/ (root)`, then **Save**.
4. After a few minutes the page is at `https://YOUR-NAME.github.io/fish-units/`. Send this link to your staff.

The repository holds only the app. Records are never uploaded to GitHub. Do not add backup files or downloaded records to it.

## Or use Netlify

Sign in at netlify.com, open app.netlify.com/drop and drop the whole `aquasanad` folder. Set the project to public. To update, drop the new folder on the same project.

## Install on a phone

- **Android:** open the link in Chrome and tap **Install app** (or the menu, then **Add to Home screen**).
- **iPhone:** open the link in Safari, tap **Share**, then **Add to Home Screen**. Do this before entering records.

## GPS, red values and QR labels

**Location:** the app looks for your position by itself when you add a unit, first through the internet, then GPS. Allow location when the phone asks.

**Red values:** when a recorded value is outside its limits, its button turns red. Tap it for advice. This happens when the app is open and a record is saved, so the phone does not warn you while the app is closed.

**QR labels:** a label opens the data entry page of its unit, on a phone that already has that unit. Put the app at its final web address before you print labels, because the address is inside the code. On iPhone, use **Scan a QR code** inside the installed app, because the camera opens Safari, which keeps separate records.

## Photo check

Reading signs from a photo works in the Claude version of the app. The phone app can send the photo to another app such as Google Lens, shows links to similar photos, and lets you mark the signs yourself.

## Records

**Shared farm:** when `firebase-config.js` is filled in, each person signs in with their own account and the whole team sees the same records. The setup guide came with the app, in the `setup` folder.

**Without accounts:** each phone keeps its own records. To bring phones together, open **Download**, choose **Save backup file**, send the file, and choose **Add records from a file** on the other phone. Set up the units on one phone first and send its backup file to the others, so that all phones share the same units. Clearing the browser data or removing the app can delete the records, so save a backup file every week.

## التثبيت على الهاتف

- **أندرويد:** افتح الرابط في كروم ثم اضغط **تثبيت التطبيق**.
- **آيفون:** افتح الرابط في سفاري، ثم **مشاركة**، ثم **إضافة إلى الشاشة الرئيسية**، قبل إدخال أي سجلات.

عند استخدام مزرعة مشتركة يسجل كل زميل الدخول بحسابه ويرى الجميع السجلات نفسها. بدون حسابات تُحفظ السجلات على كل هاتف على حدة. لنقلها افتح **التنزيل** ثم **حفظ نسخة احتياطية**، وأرسل الملف، ثم اختر **إضافة سجلات من ملف** على الهاتف الآخر.

## Updating the app

Upload everything inside the `aquasanad` folder in place of the old files, including `version.json` and `sw.js`. After a few minutes, phones that open the app online see that a new version is ready. They can also press **Check for updates** at the bottom of the app, then **Download the update**. Records stay as they are.

If you change a file yourself, raise the version number by one in three places: `V` in `sw.js`, `v` in `version.json`, and `VER` in `index.html`.

Excel files are made with SheetJS Community Edition 0.18.5 (Apache License 2.0). QR codes are made with qrcode-generator 1.4.4 (MIT License) and read with jsQR 1.4.0 (Apache License 2.0). Shared farms use the Firebase JavaScript SDK 11.10.0 (Apache License 2.0).

## Photo credits

The photos were cropped and resized. Photos under a CC BY-SA license stay under that license.

- `img/nile.jpg`: Oreochromis niloticus, photo supplied by the owner of the app, source and license not recorded
- `img/redt.jpg`: [Pla thapthim](https://commons.wikimedia.org/wiki/File:Pla_thapthim.jpg), Takeaway, CC BY-SA 3.0
- `img/blue.jpg`: [Oreochromis aureus](https://www.inaturalist.org/observations/263918977), gwynmwilliams, CC BY 4.0
- `img/catfish.jpg`: [Clarias gariepinus](https://www.inaturalist.org/observations/30939711), Shaunak Modi, CC BY 4.0
- `img/carp.jpg`: [Cyprinus carpio](https://www.inaturalist.org/observations/248242693), Quinn, CC BY 4.0
- `img/silver.jpg`: [Hypophthalmichthys molitrix](https://www.inaturalist.org/observations/125928011), iNaturalist contributor, CC0
- `img/grass.jpg`: [Ctenopharyngodon idella](https://www.inaturalist.org/observations/115404853), iNaturalist contributor, CC0
- `img/mullet.jpg`: Mullet, photo supplied by the owner of the app, source and license not recorded
- `img/thinlip.jpg`: [Chelon ramada](https://www.inaturalist.org/observations/379342661), iNaturalist contributor, CC0
- `img/trout.jpg`: [Oncorhynchus mykiss](https://www.inaturalist.org/observations/2714093), iNaturalist contributor, CC0
- `img/bass.jpg`: Dicentrarchus labrax, photo supplied by the owner of the app, source and license not recorded
- `img/bream.jpg`: Sparus aurata, photo supplied by the owner of the app, source and license not recorded
- `img/meagre.jpg`: [Argyrosomus regius](https://www.inaturalist.org/observations/39645937), Karim Haddad, CC BY 4.0
- `img/grouper.jpg`: [Epinephelus marginatus](https://www.inaturalist.org/observations/82684867), jeyre, CC BY 4.0
- `img/wgrouper.jpg`: [Epinephelus aeneus](https://www.inaturalist.org/observations/240788754), Katerina Kalogerini, CC BY 4.0
- `img/barra.jpg`: [Lates calcarifer](https://www.inaturalist.org/observations/159181766), Andreas Christian Yudhistira, CC BY 4.0
- `img/pond.jpg`: [Bismillah Matsho Khamar](https://commons.wikimedia.org/wiki/File:Bismillah_Matsho_Khamar.jpg), Shamsu Uddin Shibli, CC BY-SA 4.0
- `img/concrete.jpg`: Concrete tanks, photo supplied by the owner of the app, source and license not recorded
- `img/fiber.jpg`: [Aquaculture Tank](https://commons.wikimedia.org/wiki/File:Aquaculture_Tank.jpg), Alabama Extension, CC0
- `img/ras.jpg`: RAS tanks, photo supplied by the owner of the app, source and license not recorded
- `img/aquarium.jpg`: Glass aquaria, photo supplied by the owner of the app, source and license not recorded
- `img/cage.jpg`: Fish cages, photo supplied by the owner of the app, source and license not recorded
- `img/hapa.jpg`: Hapa nets, photo supplied by the owner of the app, source and license not recorded
- `img/water.jpg`: Water sample, photo supplied by the owner of the app, source and license not recorded
- `img/feed.jpg`: Feed pellets, photo supplied by the owner of the app, source and license not recorded
- `img/meds.jpg`: Veterinary medicine store, photo supplied by the owner of the app, source and license not recorded
- `img/dead.jpg`: [Mugil cephalus](https://www.inaturalist.org/observations/88752384), Garth Harwood, CC BY 4.0
- `img/scale.jpg`: Fish sampling, photo supplied by the owner of the app, source and license not recorded
- `img/hero.jpg`: [Aquaculture overview](https://commons.wikimedia.org/wiki/File:Aquaculture_overview.jpg), Oregon State University, CC BY-SA 2.0
- `img/shrimp.jpg`: [Penaeus vannamei 01](https://commons.wikimedia.org/wiki/File:Penaeus_vannamei_01.jpg), Wikimedia Commons, Public domain
- `img/check.jpg`: Fish examination, photo supplied by the owner of the app, source and license not recorded
