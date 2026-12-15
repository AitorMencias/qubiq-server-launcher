import type { coreZomboid as source } from '../es/coreZomboid'
import type { Translation } from '../../types'

export const coreZomboid: Translation<typeof source> = {
  'core.pz.presetMissing':
    'गेम में कठिनाई का प्रीसेट {file} नहीं है। सर्वर को कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें।',
  'core.pz.firstStart.exited': 'सर्वर पहली बार शुरू होते समय बंद हो गया। इंस्टेंस का लॉग देखें।',
  'core.pz.firstStart.timeout':
    'सर्वर दस मिनट में शुरू नहीं हो पाया। इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करके देखें।',
  'core.pz.firstStart.generating': 'दुनिया बनाई जा रही है ({seconds} से.)',
  'core.pz.firstStart.stopping': 'सर्वर सेव करके रोका जा रहा है',
  'core.pz.adminPasswordShort':
    'एडमिन पासवर्ड कम से कम {min} अक्षरों का होना चाहिए: इससे पूरे गेम पर नियंत्रण मिलता है।',
  'core.pz.adminPasswordChars': 'एडमिन पासवर्ड में स्पेस या उद्धरण चिह्न नहीं हो सकते।',
  'core.pz.serverPasswordShort': 'सर्वर पासवर्ड कम से कम {min} अक्षरों का होना चाहिए।',
  'core.pz.needDifficulty': 'गेम के लिए कोई कठिनाई चुननी होगी।',
  'core.pz.install.downloading': 'Steam से Project Zomboid डाउनलोड हो रहा है (पहली बार लगभग 6.7 GB)',
  'core.pz.install.firstStart': 'सर्वर पहली बार शुरू हो रहा है',
  'core.pz.install.applying': 'आपने जो चुना, वह लागू हो रहा है',
  'core.pz.missingJava':
    'Zomboid सर्वर के साथ आने वाला Java नहीं है। इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें।',
  'core.pz.rconSilent': 'सर्वर चल रहा है, पर कंसोल को जवाब नहीं देता।',
  'core.pz.log.joining': '{player} जुड़ने की कोशिश कर रहा है…',
  'core.pz.log.ready': 'दुनिया लोड हो गई। सर्वर अब खिलाड़ियों को आने दे रहा है।',
  'core.pz.log.adminCreated': 'एडमिन खाता {name} बनाया गया।',
  'core.pz.log.playing': '{player} अब खेल रहा है।',
  'core.pz.log.modMissing':
    'मॉड {mod} नहीं मिला: सर्वर उसके बिना चलता रहेगा। इसे कॉन्फ़िगरेशन → मॉड में देखें।',
  'core.pz.log.modLoaded': 'मॉड लोड हुआ: {mod}।',
  'core.pz.log.saving': 'गेम सेव हो रहा है…',
  'core.pz.log.stopping': 'सर्वर रोका जा रहा है…',
  'core.pz.log.upnpSearching':
    'ऐसा राउटर खोजा जा रहा है जो ख़ुद पोर्ट खोले। ऐप इसे बंद रखता है, इसलिए इसमें ज़्यादा समय नहीं लगना चाहिए।',
  'core.pz.log.upnpNone':
    'आपका राउटर ख़ुद पोर्ट नहीं खोलता। अगर आप चाहते हैं कि बाहर के लोग जुड़ें, तो कॉन्फ़िगरेशन → कनेक्शन देखें।',
  'core.pz.diag.portTitle': 'पोर्ट पहले से इस्तेमाल में है',
  'core.pz.diag.portDetail':
    'कोई दूसरा प्रोग्राम सर्वर का पोर्ट इस्तेमाल कर रहा है। पोर्ट कॉन्फ़िगरेशन → कनेक्शन में बदलें या उसे इस्तेमाल करने वाली चीज़ बंद करें।',
  'core.pz.diag.memoryTitle': 'मेमोरी ख़त्म हो गई',
  'core.pz.diag.memoryDetail':
    'Zomboid काफ़ी माँगता है, और Build 42 पिछले से ज़्यादा। कॉन्फ़िगरेशन → सेटिंग्स में इसकी मेमोरी बढ़ाएँ, या जगह बनाने के लिए कुछ बंद करें।',
  'core.pz.diag.filesTitle': 'गेम का कुछ हिस्सा नहीं है',
  'core.pz.diag.filesDetail':
    'सर्वर में फ़ाइलें कम हैं। इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें: यह सब कुछ दोबारा डाउनलोड किए बिना मौजूद चीज़ें जाँचता है।',
  'core.pz.diag.cleanTitle': 'सर्वर बंद हो गया',
  'core.pz.diag.cleanDetail': 'यह गेम सेव करके सामान्य रूप से बंद हुआ।',
  'core.pz.diag.unknownTitle': 'सर्वर अचानक बंद हो गया',
  'core.pz.diag.unknownDetail':
    'एग्ज़िट कोड {code}। क्या हुआ, यह देखने के लिए कंसोल की आख़िरी पंक्तियाँ देखें।',
  'core.pz.mods.downloading': 'Steam वर्कशॉप से मॉड डाउनलोड हो रहा है',
  'core.pz.mods.noModInside':
    'जो डाउनलोड हुआ उसमें कोई मॉड नहीं है। शायद यह वर्कशॉप की कोई ऐसी चीज़ है जो मॉड नहीं है (तस्वीरों वाला मैप, अलग अनुवाद), या इसके लेखक ने इसे गलत अपलोड किया है।',
  'core.pz.mods.placing': 'मॉड सर्वर पर रखा जा रहा है',
  'core.pz.mods.emptyItem': 'वर्कशॉप की चीज़ खाली थी।',
  'core.pz.mods.notDownloaded': 'यह अभी डाउनलोड नहीं हुआ है।',
  'core.pz.mods.wrongVersion': 'यह गेम के इस वर्शन के लिए नहीं है: यह {versions} के लिए बना है।',
  'core.pz.mods.noVersionFolder':
    'इसमें वर्शन फ़ोल्डर नहीं है, इसलिए सर्वर इसे नहीं ढूँढ पाता। यह पुराने तरीके से बना है।',
  'core.pz.mods.missingDeps': 'इसे दूसरे मॉड चाहिए जो नहीं हैं: {mods}।',
  'core.pz.onlyZomboid': 'यह काम सिर्फ़ Project Zomboid सर्वर के लिए है।',
  'core.pz.ini.notWritten':
    'सर्वर ने अभी अपना कॉन्फ़िगरेशन नहीं लिखा है। इसे एक बार शुरू करें और यहाँ लौटें।',
  'core.pz.ini.rconPassword': 'यह रिमोट कंसोल का पासवर्ड है, जिसे ऐप संभालता है',
  'core.pz.ini.managed': 'इसे ऐप संभालता है और हर बार शुरू होने पर फिर से लिखता है',
  'core.pz.ini.managedKey':
    '{key} को ऐप संभालता है: इसे कॉन्फ़िगरेशन में बदलें, यहाँ नहीं, नहीं तो अगली बार शुरू होने पर यह खो जाएगा।',
  'core.pz.ini.notAccepted': 'सर्वर ने {key} स्वीकार नहीं किया: {answer}',
  'core.pz.sandbox.notWritten': 'सर्वर ने अभी गेम के नियम नहीं लिखे हैं। इसे एक बार शुरू करें और यहाँ लौटें।',
  'core.pz.sandbox.version': 'यह फ़ॉर्मैट का वर्शन है, जिसे गेम तय करता है',
  'core.pz.notConnected': '{player} जुड़ा हुआ नहीं है।',
  'core.pz.account.needBoth': 'यूज़रनेम और उसका पासवर्ड दोनों चाहिए।',
  'core.pz.account.nameSpaces': 'यूज़रनेम में स्पेस नहीं हो सकते।',
  'core.pz.account.passwordChars': 'पासवर्ड में स्पेस या उद्धरण चिह्न नहीं हो सकते।',
  'core.pz.account.exists': '{name} खाता पहले से है।',
  'core.pz.account.passwordEmpty': 'पासवर्ड खाली नहीं रह सकता।',
  'core.pz.mods.badLink': 'यह वर्कशॉप का मॉड नहीं है। इसका लिंक (ब्राउज़र की बार वाला) या इसका नंबर चिपकाएँ।',
  'core.pz.mods.already': 'वह मॉड पहले से इस सर्वर पर है।',
  'core.pz.mods.otherGame': 'वर्कशॉप की यह चीज़ किसी दूसरे गेम की है, Project Zomboid की नहीं।',
  'core.pz.mods.notHere': 'वह मॉड इस सर्वर पर नहीं है।',
  'core.pz.needRunning':
    'सर्वर चालू होना चाहिए: Zomboid में खाते सर्वर के अपने डेटाबेस में रहते हैं और सिर्फ़ वही उन्हें बदल सकता है।',
  'core.pz.whoMissing': 'बताना होगा कि किसे।',
  'core.pz.order.ban': 'सर्वर बैन का आदेश नहीं समझ पाया, इसलिए उसने कुछ नहीं किया। जवाब: {answer}',
  'core.pz.order.setRole':
    'सर्वर एक्सेस स्तर बदलने का आदेश नहीं समझ पाया, इसलिए उसने कुछ नहीं किया। जवाब: {answer}',
  'core.pz.order.kick': 'सर्वर निकालने का आदेश नहीं समझ पाया, इसलिए उसने कुछ नहीं किया। जवाब: {answer}',
  'core.pz.order.addAccount':
    'सर्वर खाता बनाने का आदेश नहीं समझ पाया, इसलिए उसने कुछ नहीं किया। जवाब: {answer}',
  'core.pz.order.setPassword':
    'सर्वर पासवर्ड बदलने का आदेश नहीं समझ पाया, इसलिए उसने कुछ नहीं किया। जवाब: {answer}',
  'core.pz.ini.noAnswer': 'कोई जवाब नहीं',
  'core.pz.log.saved': 'गेम सेव हो गया।',
  'core.pz.notResponding': 'जवाब नहीं दे रहा।',
}
