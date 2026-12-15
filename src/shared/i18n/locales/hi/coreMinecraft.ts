import type { coreMinecraft as source } from '../es/coreMinecraft'
import type { Translation } from '../../types'

export const coreMinecraft: Translation<typeof source> = {
  'core.mc.pickImport.title': 'सर्वर का वह फ़ोल्डर जिसे आप लाना चाहते हैं',
  'core.mc.pickImport.button': 'यह फ़ोल्डर चुनें',
  'core.mc.pickStart.title': 'वह फ़ाइल जिससे सर्वर शुरू होता है',
  'core.mc.pickStart.button': 'इससे शुरू करें',
  'core.mc.pickStart.filter': 'स्टार्टअप फ़ाइल (.bat, .cmd, .jar)',
  'core.mc.import.leftovers':
    'सर्वर अब QubiQ में है, लेकिन {path} की हर चीज़ हटाई नहीं जा सकी। अब इसकी ज़रूरत नहीं: जब चाहें इसे हटा दें।',
  'core.mc.custom.noVersionChange':
    'कस्टम सर्वर का वर्शन ऐप से नहीं बदलता: उसके फ़ोल्डर में क्या है, यह उसका मॉडपैक या इंस्टॉलर तय करता है।',
  'core.mc.version.noServer': '{type} वर्शन {version} के लिए सर्वर प्रकाशित नहीं करता।',
  'core.mc.import.incomplete':
    'यह सर्वर पूरी तरह नहीं लाया जा सका, और इसका फ़ोल्डर अभी भी वहीं है। इसे हटाकर फिर से जोड़ें (एडवांस्ड मोड में “सर्वर फिर से इंस्टॉल करें” से भी दोबारा कोशिश कर सकते हैं)।',
  'core.mc.props.unknown': 'सर्वर बनाते समय अज्ञात सेटिंग: {key}',
  'core.mc.props.invalid': '{name} के लिए अमान्य मान: {value}',
  'core.mc.content.unsupported': 'इस तरह का सर्वर प्लगइन या मॉड नहीं चलाता।',
  'core.mc.content.worldConfig': 'इस दुनिया की सेटिंग्स ({world})',
  'core.mc.content.defaultConfigs': 'वह टेम्पलेट जिसे नई दुनियाएँ कॉपी करती हैं',
  'core.mc.content.tooBigNote': 'यहाँ संपादित करने के लिए बहुत बड़ा',
  'core.mc.content.badPath': 'कॉन्फ़िगरेशन का पथ अमान्य है।',
  'core.mc.content.notContent': 'वह फ़ाइल किसी प्लगइन या मॉड की नहीं है।',
  'core.mc.content.notEditable': 'इस फ़ॉर्मैट को ऐप से संपादित नहीं किया जा सकता।',
  'core.mc.content.tooBig': 'फ़ाइल यहाँ संपादित करने के लिए बहुत बड़ी है।',
  'core.mc.content.notUtf8Reason': 'फ़ाइल UTF-8 में नहीं है',
  'core.mc.content.notUtf8':
    'फ़ाइल UTF-8 में सेव नहीं है और लिखते समय ख़राब हो सकती है। इसे टेक्स्ट एडिटर से खोलें।',
  'core.mc.content.changed':
    'आपके खोलने के बाद फ़ाइल बदल गई है: शायद प्लगइन ने इसे ख़ुद फिर से लिखा, या आपने इसे हाथ से बदला। अभी इसमें क्या है, देखने के लिए इसे फिर से खोलें।',
  'core.mc.content.notUtf8Short': 'फ़ाइल UTF-8 में सेव नहीं है: इसे टेक्स्ट एडिटर से खोलें।',
  'core.mc.content.roundTrip': 'सेव नहीं हुआ: नतीजा मूल फ़ाइल जैसा नहीं पढ़ा जा रहा था। कृपया हमें बताएँ।',
  'core.mc.content.badFileName': 'फ़ाइल का नाम अमान्य है।',
  'core.mc.official.missing':
    'ऐप में {plugin} नहीं है। अगर यह इंस्टॉलेशन है, तो इसे फिर से इंस्टॉल करें; डेवलपमेंट में इसे “npm run plugins” डाउनलोड करता है।',
  'core.mc.official.unknown': 'आधिकारिक प्लगइन {id} मौजूद नहीं है।',
  'core.mc.official.incompatible': '{plugin} इस तरह के सर्वर के साथ काम नहीं करता।',
  'core.mc.official.unsupported': 'इस तरह का सर्वर प्लगइन नहीं चलाता।',
  'core.mc.official.noConfig': '{plugin} का अभी कोई कॉन्फ़िगरेशन नहीं है। पहले इसे इंस्टॉल करें।',
  'core.mc.official.partialSave':
    'सेव नहीं हो सका: {labels}। आपकी {file} में ये विकल्प नहीं हैं और ऐप के टेम्पलेट में भी नहीं, इसलिए शायद प्लगइन का फ़ॉर्मैट बदल गया है। बाकी सब सेव हो गया है।',
  'core.mc.start.outside': 'स्टार्टअप फ़ाइल सर्वर फ़ोल्डर के अंदर होनी चाहिए।',
  'core.mc.start.badType': 'स्टार्टअप फ़ाइल .bat, .cmd या .jar होनी चाहिए।',
  'core.mc.start.generated': '{file} को QubiQ हर बार शुरू होते समय मूल फ़ाइल से बनाता है। मूल फ़ाइल चुनें।',
  'core.mc.start.missing': 'स्टार्टअप फ़ाइल {file} मौजूद नहीं है।',
  'core.mc.folder.notAbsolute': 'फ़ोल्डर का पथ पूरा नहीं है।',
  'core.mc.folder.missing': 'वह फ़ोल्डर मौजूद नहीं है।',
  'core.mc.folder.link': 'वह फ़ोल्डर किसी दूसरे का शॉर्टकट है। असली फ़ोल्डर चुनें।',
  'core.mc.folder.notFolder': 'यह फ़ोल्डर नहीं है।',
  'core.mc.folder.drive': 'पूरी ड्राइव नहीं लाई जा सकती। सर्वर फ़ोल्डर चुनें।',
  'core.mc.folder.isQubiq': 'वह फ़ोल्डर पहले से QubiQ का है।',
  'core.mc.folder.containsQubiq':
    'उस फ़ोल्डर में QubiQ का डेटा है। सर्वर फ़ोल्डर चुनें, उसे रखने वाला फ़ोल्डर नहीं।',
  'core.mc.folder.personal':
    'यह निजी या सिस्टम फ़ोल्डर है (डेस्कटॉप, दस्तावेज़, डाउनलोड...)। सर्वर फ़ोल्डर चुनें, उसे रखने वाला नहीं: इसे पूरा का पूरा ले जाया जाएगा।',
  'core.mc.folder.notMinecraft':
    'यह Minecraft सर्वर नहीं लगता: इसमें server.properties, eula.txt या इसे शुरू करने वाली कोई चीज़ नहीं है। वह फ़ोल्डर चुनें जिसमें सर्वर की run.bat (या .jar) है।',
  'core.mc.folder.noStart': 'फ़ोल्डर में इसे शुरू करने के लिए कोई .bat, .cmd या .jar नहीं है।',
  'core.mc.start.notFound': 'स्टार्टअप फ़ाइल {file} नहीं मिली। सेटिंग्स → स्टार्टअप फ़ाइल में दूसरी चुनें।',
  'core.mc.move.link':
    'फ़ोल्डर में किसी दूसरी जगह का लिंक है ({path}), और दूसरी तरफ़ की चीज़ें साथ लिए बिना इसे ड्राइव के बीच कॉपी नहीं किया जा सकता। लिंक हटाएँ या सर्वर फ़ोल्डर को उसी ड्राइव पर ले जाएँ जिस पर QubiQ है।',
  'core.mc.move.busy':
    '{folder} को ले जाया नहीं जा सकता: कोई चीज़ इसका उपयोग कर रही है। अगर सर्वर QubiQ के बाहर खुला है तो उसे बंद करें, और कोई भी प्रोग्राम या कंसोल विंडो जिसमें इसके अंदर का कुछ खुला हो, फिर दोबारा कोशिश करें। फ़ोल्डर वहीं है, बिना बदलाव के।',
  'core.mc.move.targetNotEmpty':
    'QubiQ में सर्वर फ़ोल्डर में पहले से चीज़ें हैं, इसलिए उसके ऊपर कुछ नहीं लाया जाता। यह सर्वर हटाकर फिर से जोड़ें।',
  'core.mc.move.prepareFailed':
    'QubiQ में सर्वर फ़ोल्डर तैयार नहीं हो सका ({code})। थोड़ी देर में फिर कोशिश करें। आपका फ़ोल्डर वहीं है, बिना बदलाव के।',
  'core.mc.move.moving': 'सर्वर फ़ोल्डर ले जाया जा रहा है',
  'core.mc.move.gone': 'फ़ोल्डर {folder} अब मौजूद नहीं है।',
  'core.mc.move.copying': 'दूसरी ड्राइव से कॉपी हो रहा है: {total} में से {copied} MB',
  'core.mc.move.mismatch':
    'कॉपी मूल जैसी नहीं बनी (फ़ाइलें कम हैं या आकार अलग है)। कुछ भी नहीं हटाया गया: फ़ोल्डर वहीं है।',
  'core.mc.move.removingOriginal': 'कॉपी पूरी हुई। मूल फ़ोल्डर हटाया जा रहा है',
  'core.mc.installer.runFailed': '{name} का इंस्टॉलर नहीं चल सका: {message}',
  'core.mc.installer.exitCode': '{name} का इंस्टॉलर कोड {code} के साथ बंद हुआ।\nआख़िरी पंक्तियाँ:\n{tail}',
  'core.mc.installer.noOutput':
    '{name} का इंस्टॉलर पूरा हुआ, पर उसने न argfile बनाई न चलने वाला jar। आमतौर पर इसका कारण एंटीवायरस का लिखना रोकना या लाइब्रेरी का डाउनलोड बीच में कटना होता है। launcher.log देखें और फिर से कोशिश करें।',
  'core.mc.forge.finding': 'Forge का सुझाया गया वर्शन खोजा जा रहा है',
  'core.mc.forge.downloading': 'Forge इंस्टॉलर डाउनलोड हो रहा है',
  'core.mc.forge.installing': 'Forge इंस्टॉल हो रहा है (इसमें कुछ मिनट लग सकते हैं)',
  'core.mc.forge.noLaunch':
    'पता नहीं चल रहा कि यह Forge सर्वर कैसे शुरू हो। शायद इंस्टॉलेशन अधूरा रह गया: इंस्टेंस फिर से इंस्टॉल करके देखें।',
  'core.mc.install.noInstaller': '{distribution} डिस्ट्रीब्यूशन के लिए कोई इंस्टॉलर नहीं है।',
  'core.mc.neoforge.finding': 'NeoForge का नवीनतम वर्शन खोजा जा रहा है',
  'core.mc.neoforge.downloading': 'NeoForge इंस्टॉलर डाउनलोड हो रहा है',
  'core.mc.neoforge.installing': 'NeoForge इंस्टॉल हो रहा है (इसमें कुछ मिनट लग सकते हैं)',
  'core.mc.neoforge.noLaunch':
    'पता नहीं चल रहा कि यह NeoForge सर्वर कैसे शुरू हो। शायद इंस्टॉलेशन अधूरा रह गया: इंस्टेंस फिर से इंस्टॉल करके देखें।',
  'core.mc.vanilla.catalog': 'Mojang का कैटलॉग देखा जा रहा है',
  'core.mc.download.server': 'सर्वर डाउनलोड हो रहा है',
  'core.mc.paper.findingAny': 'Paper का नवीनतम बिल्ड खोजा जा रहा है, टेस्ट बिल्ड समेत',
  'core.mc.paper.findingStable': 'Paper का नवीनतम स्थिर बिल्ड खोजा जा रहा है',
  'core.mc.fabric.meta': 'Fabric का मेटाडेटा देखा जा रहा है',
  'core.mc.fabric.ready': 'Fabric तैयार है। पहली बार शुरू करने के लिए कनेक्शन चाहिए होगा।',
  'core.mc.fabric.missingJar':
    'fabric-server-launch.jar नहीं है। इंस्टॉलेशन अधूरा रह गया: इंस्टेंस फिर से इंस्टॉल करें।',
  'core.mc.java.noExe':
    'Java {major} डाउनलोड हुआ, पर पैकेज में java.exe नहीं मिली। जाँचें कि एंटीवायरस ने एक्सट्रैक्शन रोका तो नहीं।',
  'core.mc.java.unzipFailed': '{file} अनज़िप नहीं हो सकी: {message}',
  'core.mc.diag.portTitle': 'वह पोर्ट पहले से इस्तेमाल में है',
  'core.mc.diag.portDetail':
    'कोई दूसरा प्रोग्राम (या शायद आपका कोई दूसरा चालू सर्वर) यह पोर्ट इस्तेमाल कर रहा है। आप इसे बदलकर फिर से कोशिश कर सकते हैं।',
  'core.mc.diag.javaTitle': 'इस वर्शन को नया Java चाहिए',
  'core.mc.diag.javaDetail':
    'सर्वर इस्तेमाल हो रहे Java से नए वर्शन के साथ कंपाइल हुआ है। हम सही वर्शन अपने आप डाउनलोड कर सकते हैं।',
  'core.mc.diag.memoryTitle': 'सर्वर की मेमोरी ख़त्म हो गई',
  'core.mc.diag.memoryDetail':
    'अभी दी गई RAM काफ़ी नहीं है। अगर आपके कंप्यूटर में गुंजाइश है, तो इसे बढ़ाने से आमतौर पर हल हो जाता है।',
  'core.mc.diag.eulaTitle': 'Minecraft की EULA स्वीकार करनी बाकी है',
  'core.mc.diag.eulaDetail':
    'Mojang सर्वर चलाने से पहले अपनी शर्तें स्वीकार करवाता है। हर सर्वर के लिए बस एक बार पुष्टि करनी होती है।',
  'core.mc.diag.portDetailShort': 'कोई दूसरा प्रोग्राम वही पोर्ट इस्तेमाल कर रहा है।',
  'core.mc.diag.crashTitle': 'सर्वर अचानक बंद हो गया',
  'core.mc.diag.exitTail': 'एग्ज़िट कोड {code}। लॉग की आख़िरी पंक्तियाँ:\n{tail}',
  'core.mc.diag.exitEmpty': 'एग्ज़िट कोड {code}। लॉग में कोई संदेश नहीं था।',
  'core.mc.ping.timeout': 'सर्वर ने समय पर जवाब नहीं दिया।',
  'core.mc.ping.closed': 'सर्वर ने बिना जवाब दिए कनेक्शन बंद कर दिया।',
  'core.mc.ping.unexpected': 'सर्वर से अनपेक्षित जवाब।',
  'core.mc.ping.incomplete': 'सर्वर से अधूरा जवाब।',
  'core.mc.ping.unreadable': 'सर्वर ने ऐसा जवाब दिया जो पढ़ा नहीं जा सकता।',
  'core.mc.check.status': 'जाँच सेवा ने {status} जवाब दिया।',
  'core.mc.check.unreachable': 'सेवा से संपर्क नहीं हो सका।',
  'core.mc.onlyMinecraft': 'यह काम सिर्फ़ Minecraft सर्वर के लिए है।',
  'core.mc.custom.onlyCustomStart': 'सिर्फ़ कस्टम सर्वर अपनी स्टार्टअप फ़ाइल चुनते हैं।',
  'core.mc.versions.none': '{distribution} के लिए कोई वर्शन उपलब्ध नहीं है।',
  'core.mc.fabric.noLoader': 'Fabric ने लोडर का कोई वर्शन नहीं लौटाया।',
  'core.mc.fabric.noInstaller': 'Fabric ने इंस्टॉलर का कोई वर्शन नहीं लौटाया।',
  'core.mc.forge.noVersion': 'Forge, Minecraft {version} के लिए कोई वर्शन प्रकाशित नहीं करता।',
  'core.mc.mojang.unknown': 'वर्शन {version}, Mojang के कैटलॉग में नहीं है।',
  'core.mc.mojang.noServer':
    'वर्शन {version} का कोई डाउनलोड करने लायक सर्वर नहीं है। बहुत पुराने वर्शनों में server.jar नहीं होती (§4.1)।',
  'core.mc.neoforge.noVersion': 'NeoForge, Minecraft {version} के लिए कोई वर्शन प्रकाशित नहीं करता।',
  'core.mc.neoforge.onlyBeta':
    'Minecraft {version} के लिए NeoForge के पास सिर्फ़ टेस्ट वर्शन हैं (नवीनतम {latest} है)। कोई दूसरा वर्शन चुनें या सर्वर बनाते समय टेस्ट वर्शन स्वीकार करें।',
  'core.mc.paper.experimental':
    '{version} के लिए Paper का नवीनतम बिल्ड प्रायोगिक है ({channel})। कोई दूसरा वर्शन चुनें या सर्वर बनाते समय टेस्ट वर्शन वाला बॉक्स चुनें।',
  'core.mc.paper.noDownload': 'Paper, {version} के लिए सर्वर डाउनलोड प्रकाशित नहीं करता।',
  'core.mc.world.nameEmpty': 'दुनिया को एक नाम दें।',
  'core.mc.world.nameTooLong': 'नाम बहुत लंबा है (ज़्यादा से ज़्यादा 40 अक्षर)।',
  'core.mc.world.nameChars': 'नाम में ये नहीं हो सकते: < > : " / \\ | ? *',
  'core.mc.world.nameInvalid': 'नाम में अमान्य अक्षर हैं।',
  'core.mc.world.nameTrailing': 'नाम बिंदु या स्पेस पर ख़त्म नहीं हो सकता।',
  'core.mc.world.nameSuffix': 'वह प्रत्यय आयामों के लिए आरक्षित है। दूसरा नाम चुनें।',
  'core.mc.world.nameReserved': 'सर्वर उस नाम का किसी और चीज़ के लिए उपयोग करता है। दूसरा चुनें।',
  'core.mc.world.nameWindows': 'Windows उस नाम को आरक्षित रखता है। दूसरा चुनें।',
  'core.mc.world.exists': '{name} नाम की दुनिया पहले से मौजूद है।',
  'core.mc.world.missing': 'दुनिया {name} मौजूद नहीं है या अधूरी है।',
  'core.mc.world.activeDelete':
    'सक्रिय दुनिया हटाई नहीं जा सकती। पहले कोई दूसरी सक्रिय करें और फिर से कोशिश करें।',
  'core.mc.world.gone': 'दुनिया {name} अब मौजूद नहीं है।',
  'core.mc.java.checking': 'Java {major} जाँचा जा रहा है',
  'core.mc.java.downloading': 'Java {major} डाउनलोड हो रहा है',
  'core.mc.java.installing': 'Java {major} इंस्टॉल हो रहा है',
}
