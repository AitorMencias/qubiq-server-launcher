import type { coreRust as source } from '../es/coreRust'
import type { Translation } from '../../types'

export const coreRust: Translation<typeof source> = {
  'core.rust.sizeRange': 'मैप का आकार {min} और {max} मीटर के बीच होना चाहिए।',
  'core.rust.seedRange': 'सीड 1 और {max} के बीच की संख्या होनी चाहिए।',
  'core.rust.unknownSetting': 'Rust में {key} नाम की कोई सेटिंग नहीं है।',
  'core.rust.install.downloading': 'Steam से Rust डाउनलोड हो रहा है (पहली बार लगभग 5.5 GB)',
  'core.rust.install.reapplyOxide': 'Oxide फिर से लगाया जा रहा है',
  'core.rust.missingExe':
    'सर्वर की एग्ज़िक्यूटेबल फ़ाइल नहीं है। इसे कॉन्फ़िगरेशन → सर्वर से फिर से इंस्टॉल करें।',
  'core.rust.rconPortBusy':
    'पोर्ट {port} (TCP), जिससे ऐप सर्वर से बात करता है, किसी दूसरे प्रोग्राम के पास है। सर्वर का पोर्ट कॉन्फ़िगरेशन → कनेक्शन में बदलें।',
  'core.rust.stopWhileGenerating':
    'मैप बनाते समय Rust रुकने का आदेश नहीं मानता। काम पूरा होते ही यह सेव करके रुक जाएगा: बड़े मैप के साथ, कुछ मिनट।',
  'core.rust.portOpenSilent':
    'सर्वर का पोर्ट खुला है, पर वह अभी जवाब नहीं दे रहा। आमतौर पर वह अभी मैप बना रहा होता है।',
  'core.rust.notListed':
    'आपके पते पर Steam में कोई Rust सर्वर दर्ज नहीं है। अगर आपने इसे अभी-अभी शुरू किया है, तो एक मिनट दें: मैप बनते ही सर्वर ख़ुद को बाहर की ओर दर्ज करता है। असली जाँच यही है कि किसी दूसरे नेटवर्क से कोई जुड़े।',
  'core.rust.log.ready': 'मैप लोड हो गया। सर्वर अब खिलाड़ियों को आने दे रहा है।',
  'core.rust.log.preparingMap':
    'मैप तैयार हो रहा है ({size} मी., सीड {seed})। अगर यह नया है, तो इसे बनने में कुछ मिनट लगते हैं।',
  'core.rust.log.loadingSave': 'बनाई गई चीज़ें वापस लाई जा रही हैं (मैप की {count} चीज़ें)…',
  'core.rust.log.steamReady': 'Steam से जुड़ गया: सर्वर अब गेम की सूची में दिखता है।',
  'core.rust.log.saving': 'मैप सेव हो रहा है…',
  'core.rust.log.stopping': 'सर्वर बंद हो रहा है…',
  'core.rust.log.rconBadPassword': 'किसी चीज़ ने गलत पासवर्ड से सर्वर के रिमोट कंसोल में घुसने की कोशिश की।',
  'core.rust.log.oxideLoading': 'प्लगइन लोडर Oxide लोड हो रहा है…',
  'core.rust.log.oxideCompiler': 'Oxide अपना कंपाइलर डाउनलोड कर रहा है (सिर्फ़ पहली बार)।',
  'core.rust.log.pluginLoaded': 'प्लगइन चल रहा है: {plugin} (वर्शन {version})।',
  'core.rust.log.pluginBroken':
    'प्लगइन {plugin} Rust के इस वर्शन के साथ कंपाइल नहीं होता: यह काम नहीं करेगा। कॉन्फ़िगरेशन → प्लगइन में नया वर्शन देखें।',
  'core.rust.diag.cleanTitle': 'सर्वर बंद हो गया',
  'core.rust.diag.cleanDetail': 'यह मैप सेव करके सामान्य रूप से बंद हुआ (किसी ने कंसोल से “quit” भेजा)।',
  'core.rust.diag.portTitle': 'पोर्ट पहले से इस्तेमाल में है',
  'core.rust.diag.portDetail':
    'कोई दूसरा प्रोग्राम सर्वर के किसी पोर्ट (गेम वाला या उसके बाद के दो) का इस्तेमाल कर रहा है। पोर्ट कॉन्फ़िगरेशन → कनेक्शन में बदलें या उसे इस्तेमाल करने वाली चीज़ बंद करें।',
  'core.rust.diag.memoryTitle': 'कंप्यूटर की मेमोरी ख़त्म हो गई',
  'core.rust.diag.memoryDetail':
    'Rust सबसे भारी है: एक मध्यम मैप सिर्फ़ शुरू होने में 4 GB से ज़्यादा लेता है। जो बंद कर सकें बंद करें —दूसरे सर्वर भी— या अगले वाइप में छोटा मैप चुनें।',
  'core.rust.diag.oxideTitle': 'Oxide, Rust के इस वर्शन से मेल नहीं खाता',
  'core.rust.diag.oxideDetail':
    'प्लगइन लोडर गेम के किसी दूसरे वर्शन का है। कॉन्फ़िगरेशन → प्लगइन देखें: अगर नया Oxide आ गया है तो इसे फिर से लगाया जा सकता है, और अगर नहीं, तो इसे हटाने से सर्वर वैसा हो जाता है जैसा Steam से आया था।',
  'core.rust.diag.unknownTitle': 'सर्वर अचानक बंद हो गया',
  'core.rust.diag.unknownDetail':
    'एग्ज़िट कोड {code}। क्या हुआ, यह देखने के लिए कंसोल की आख़िरी पंक्तियाँ देखें।',
  'core.rust.log.saved': 'मैप सेव हो गया।',
  'core.rust.oxide.noLatest': 'uMod नहीं बताता कि Oxide का नवीनतम वर्शन कौन-सा है। बाद में कोशिश करें।',
  'core.rust.oxide.notLatestBuild':
    'सर्वर Rust के नवीनतम वर्शन पर नहीं है, और Oxide सिर्फ़ नवीनतम के लिए आता है। पहले कॉन्फ़िगरेशन → सर्वर से सर्वर अपडेट करें।',
  'core.rust.oxide.onlyPublic': 'Oxide सिर्फ़ Rust के सामान्य वर्शन पर लगता है, टेस्ट ब्रांच पर नहीं।',
  'core.rust.oxide.notYet':
    'इस महीने के Rust वर्शन के लिए Oxide अभी नहीं आया है। पैच के बाद आमतौर पर कुछ घंटे लगते हैं; तब तक सर्वर चलता है, पर बिना प्लगइन के।',
  'core.rust.oxide.badPackage':
    'Oxide के पैकेज में वह नहीं है जिसकी उम्मीद थी। सर्वर की किसी चीज़ को नहीं छुआ गया।',
  'core.rust.umod.unknownAuthor': 'अज्ञात लेखक',
  'core.rust.umod.notDirect': 'uMod इसे सीधे नहीं देता: इसे इसके पेज से लेना होगा।',
  'core.rust.umod.badName': '{name} प्लगइन का मान्य नाम नहीं है।',
  'core.rust.umod.unknown': 'uMod पर {name} नाम का कोई Rust प्लगइन नहीं है।',
  'core.rust.umod.notDirectNamed': 'uMod, {name} सीधे नहीं देता: इसे इसके पेज से लेना होगा।',
  'core.rust.umod.hashMismatch':
    '{name} की फ़ाइल uMod की प्रकाशित फ़ाइल से मेल नहीं खाती। इसे इंस्टॉल नहीं किया गया।',
  'core.rust.onlyRust': 'यह काम सिर्फ़ Rust सर्वर के लिए है।',
  'core.rust.playerGone': '{player} अब सर्वर पर नहीं है।',
  'core.rust.plugin.missingOnDisk': 'यह प्लगइन फ़ोल्डर में नहीं है। क्या इसे हाथ से हटाया गया?',
  'core.rust.plugin.manualHelp':
    'इसे आपने ख़ुद फ़ोल्डर में रखा है, uMod से नहीं। Oxide फिर भी इसे लोड करता है और इसे यहाँ से बंद किया या हटाया जा सकता है, पर ऐप नहीं जानता कि यह कहाँ से आया और नए वर्शन के बारे में नहीं बता सकता।',
  'core.rust.oxide.waiting':
    'Rust के नवीनतम अपडेट ने Oxide हटा दिया है और इस महीने का वर्शन अभी नहीं आया है। तब तक सर्वर चलता है, पर बिना प्लगइन के। कुछ घंटों में फिर देखें: आते ही यह एक बटन से लग जाएगा।',
  'core.rust.oxide.finding': 'Rust के इस वर्शन के लिए Oxide खोजा जा रहा है',
  'core.rust.umod.downloading': 'uMod से {name} डाउनलोड हो रहा है',
  'core.rust.plugin.manual': 'हाथ से जोड़ा गया',
  'core.rust.wipe.inProgress': 'इस सर्वर पर पहले से एक वाइप चल रहा है।',
  'core.rust.wipe.restarting': 'नया मैप शुरू करने के लिए सर्वर अब रीस्टार्ट हो रहा है।',
  'core.rust.wipe.stopping': 'सर्वर रोका जा रहा है',
  'core.rust.wipe.logStopping': 'मैप वाइप: सर्वर रोका जा रहा है।',
  'core.rust.wipe.backingUp': 'मौजूदा मैप का बैकअप सेव हो रहा है',
  'core.rust.wipe.checkingUpdate': 'देखा जा रहा है कि Rust का नया वर्शन है या नहीं',
  'core.rust.wipe.logUpdating': 'मैप वाइप: Rust अपडेट हो रहा है।',
  'core.rust.wipe.deleting': 'मैप मिटाया जा रहा है',
  'core.rust.wipe.starting': 'नए मैप के साथ शुरू हो रहा है',
  'core.rust.wipe.scheduledStart': 'इस महीने का पैच आ गया है: तय किया गया वाइप शुरू हो रहा है।',
  'core.rust.wipe.scheduledFailed': 'तय किया गया वाइप विफल हुआ: {message}',
  'core.rust.settingRange': '{name} {min} और {max} के बीच होना चाहिए।',
  'core.rust.badSteamId': 'यह Steam पहचानकर्ता नहीं है: यह 7656 से शुरू होने वाले 17 अंक होते हैं।',
  'core.rust.offlineBanNeedsId':
    'सर्वर रुका होने पर बैन Steam पहचानकर्ता से होता है: 7656 से शुरू होने वाले 17 अंक।',
  'core.rust.kickNeedsRunning': 'किसी को निकालने के लिए सर्वर चालू होना चाहिए।',
  'core.rust.notOnServer': 'वह अब सर्वर पर नहीं है।',
  'core.rust.plugins.removeFirst': 'पहले प्लगइन हटाएँ: Oxide के बिना कोई भी लोड नहीं होगा।',
  'core.rust.oxide.removing': 'Oxide की फ़ाइलें हटाई जा रही हैं',
  'core.rust.oxide.restoring': 'गेम की मूल फ़ाइलें वापस लाई जा रही हैं',
  'core.rust.oxide.waitingShort':
    'Oxide इस महीने के अपने वर्शन का इंतज़ार कर रहा है: उसके आने तक कोई प्लगइन लोड नहीं होगा।',
  'core.rust.plugins.notHere': 'वह प्लगइन इस सर्वर पर नहीं है।',
  'core.rust.wipe.done': {
    one: 'मैप वाइप पूरा हुआ ({count} फ़ाइल)।',
    other: 'मैप वाइप पूरा हुआ ({count} फ़ाइलें)।'
  },
  'core.rust.wipe.doneBlueprints': {
    one: 'मैप वाइप पूरा हुआ ({count} फ़ाइल, ब्लूप्रिंट समेत)।',
    other: 'मैप वाइप पूरा हुआ ({count} फ़ाइलें, ब्लूप्रिंट समेत)।'
  },
  'core.rust.ban.defaultReason': 'QubiQ से बैन किया गया',
  'core.rust.wipe.updating': 'Rust अपडेट हो रहा है',
  'core.rust.kick.defaultReason': 'निकाला गया',
}
