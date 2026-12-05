/* All interface strings. Child screens use very few words; most text lives in the parent area. */
(function () {
  var T = window.TALIA;
  T.strings = {
    appName: { ar: 'عالم توتي', en: 'TOTI WORLD' },
    appSub: { ar: 'TOTI WORLD', en: 'عالم توتي' },
    langBtn: { ar: 'English', en: 'عربي' },
    back: { ar: 'رجوع', en: 'Back' },
    next: { ar: 'التالي', en: 'Next' },
    pause: { ar: 'إيقاف', en: 'Pause' },
    play: { ar: 'تشغيل', en: 'Play' },
    prev: { ar: 'السابق', en: 'Previous' },
    listen: { ar: 'استمعي', en: 'Listen' },
    playAgain: { ar: 'العبي مرة أخرى', en: 'Play again' },
    home: { ar: 'الرئيسية', en: 'Home' },
    retry: { ar: 'حاولي مرة أخرى', en: 'Try again' },
    theEnd: { ar: 'النهاية', en: 'The End' },
    readToMe: { ar: 'اقرئي لي', en: 'Read to me' },
    stars: { ar: 'نجوم', en: 'Stars' },
    myStickers: { ar: 'ملصقاتي', en: 'My Stickers' },
    newSticker: { ar: 'ملصق جديد!', en: 'New sticker!' },
    parents: { ar: 'ركن الوالدين', en: 'Parents' },
    soundOff: { ar: 'الصوت غير متاح على هذا الجهاز', en: 'Sound is not available on this device' },

    /* games */
    games_color: { ar: 'جدي اللون', en: 'Find the Color' },
    games_shape: { ar: 'جدي الشكل', en: 'Find the Shape' },
    games_animal: { ar: 'جدي الحيوان', en: 'Find the Animal' },
    games_count: { ar: 'عدّي معي', en: 'Let’s Count' },
    games_memory: { ar: 'لعبة الأزواج', en: 'Match Pairs' },
    q_count: { ar: 'كم فراشة؟', en: 'How many butterflies?' },
    roundsDone: { ar: 'أحسنتِ يا توتي!', en: 'Well done, Toti!' },

    /* PIN */
    pin_enter: { ar: 'أدخلي الرمز السري', en: 'Enter parent PIN' },
    pin_create: { ar: 'اختاري رمزًا سريًا من 4 أرقام', en: 'Choose a 4-digit PIN' },
    pin_confirm: { ar: 'أعيدي كتابة الرمز', en: 'Enter the PIN again' },
    pin_new: { ar: 'اختاري رمزًا جديدًا', en: 'Choose a new PIN' },
    pin_wrong: { ar: 'الرمز غير صحيح', en: 'Wrong PIN' },
    pin_mismatch: { ar: 'الرمزان غير متطابقين، حاولي من جديد', en: 'PINs did not match, try again' },
    pin_wait: { ar: 'انتظري قليلًا ثم حاولي', en: 'Please wait, then try again' },
    pin_del: { ar: 'حذف', en: 'Delete' },

    /* rest */
    rest_title: { ar: 'حان وقت الراحة يا توتي', en: 'Time to rest, Toti' },
    rest_sub: { ar: 'نراكِ غدًا في عالم توتي', en: 'See you tomorrow in Toti World' },

    /* parent dashboard */
    p_title: { ar: 'ركن الوالدين', en: 'Parent Area' },
    p_exit: { ar: 'خروج', en: 'Exit' },
    p_progress: { ar: 'التقدّم والنشاط', en: 'Progress & Activity' },
    p_stars: { ar: 'النجوم', en: 'Stars' },
    p_stickers: { ar: 'الملصقات', en: 'Stickers' },
    p_today: { ar: 'وقت الشاشة اليوم', en: 'Screen time today' },
    p_min: { ar: 'د', en: 'min' },
    p_week: { ar: 'آخر 7 أيام (بالدقائق)', en: 'Last 7 days (minutes)' },
    p_seen: { ar: 'العناصر التي شاهدتها', en: 'Items viewed' },
    p_games: { ar: 'الألعاب', en: 'Games' },
    p_plays: { ar: 'مرات اللعب', en: 'plays' },
    p_accuracy: { ar: 'الدقة', en: 'accuracy' },
    p_recent: { ar: 'آخر النشاطات', en: 'Recent activity' },
    p_none: { ar: 'لا يوجد نشاط بعد', en: 'No activity yet' },
    p_sections: { ar: 'الأقسام المتاحة', en: 'Available sections' },
    p_limit: { ar: 'الحد اليومي لوقت الشاشة', en: 'Daily screen-time limit' },
    p_off: { ar: 'بلا حد', en: 'No limit' },
    p_bonus: { ar: '+10 دقائق اليوم', en: '+10 min today' },
    p_bonusDone: { ar: 'تمت الإضافة', en: 'Added' },
    p_language: { ar: 'اللغة', en: 'Language' },
    p_sound: { ar: 'الصوت', en: 'Sound' },
    p_voice: { ar: 'نطق الكلمات', en: 'Spoken words' },
    p_autoplay: { ar: 'تشغيل القصص تلقائيًا', en: 'Stories play by themselves' },
    p_sfx: { ar: 'المؤثرات الصوتية', en: 'Sound effects' },
    p_on: { ar: 'تشغيل', en: 'On' },
    p_audioStatus: { ar: 'حالة الصوت على هذا الجهاز', en: 'Audio status on this device' },
    p_recorded: { ar: 'تسجيلات بشرية', en: 'Human recordings' },
    p_tts: { ar: 'الصوت الاصطناعي للجهاز', en: 'Device synthetic voice' },
    p_ttsEg: { ar: 'يوجد صوت مصري على هذا الجهاز', en: 'Egyptian Arabic voice on this device' },
    p_ttsAr: { ar: 'صوت عربي', en: 'Arabic voice' },
    p_ttsEn: { ar: 'صوت إنجليزي', en: 'English voice' },
    p_yes: { ar: 'متوفر', en: 'Available' },
    p_no: { ar: 'غير متوفر', en: 'Not available' },
    p_audioNote: {
      ar: 'إن لم تتوفر تسجيلات بشرية يستخدم التطبيق صوت الجهاز الاصطناعي، وقد لا يكون نطقه فصيحًا تمامًا. التسجيلات البشرية هي الأفضل (انظر README).',
      en: 'Without human recordings the app falls back to the device’s synthetic voice, which may not pronounce perfectly. Human recordings are best (see README).'
    },
    p_safety: { ar: 'الأمان (دائم ولا يمكن تعطيله)', en: 'Safety (always on, cannot be disabled)' },
    p_s1: { ar: 'لا إعلانات إطلاقًا', en: 'No advertising at all' },
    p_s2: { ar: 'الروابط الخارجية معطّلة', en: 'External links are disabled' },
    p_s3: { ar: 'لا يوتيوب ولا فيديو خارجي', en: 'No YouTube or external video' },
    p_s4: { ar: 'لا مشتريات ولا دردشة ولا تواصل اجتماعي', en: 'No purchases, chat or social media' },
    p_s5: { ar: 'لا كاميرا ولا ميكروفون', en: 'No camera or microphone' },
    p_s6: { ar: 'لا تشغيل تلقائي متواصل للفيديو', en: 'No endless autoplay video' },
    p_s7: { ar: 'البيانات تُحفظ على هذا الجهاز فقط', en: 'Data stays on this device only' },
    p_security: { ar: 'الرمز السري والبيانات', en: 'PIN & data' },
    p_changePin: { ar: 'تغيير الرمز السري', en: 'Change PIN' },
    p_reset: { ar: 'مسح التقدّم', en: 'Reset progress' },
    p_resetConfirm: { ar: 'اضغطي مرة أخرى للتأكيد', en: 'Tap again to confirm' },
    p_resetDone: { ar: 'تم المسح', en: 'Cleared' },
    p_storageWarn: { ar: 'تنبيه: هذا المتصفح لا يحفظ البيانات بشكل دائم', en: 'Note: this browser does not keep data permanently' },
    p_about: { ar: 'الإصدار', en: 'Version' },
    p_tvNote: { ar: 'لم يُختبر على تلفزيون LG حتى الآن', en: 'Not yet tested on a physical LG TV' }
  };

  /** Encouragement phrases. Each has a recordable clip: <lang>/praise_<n>.mp3 */
  T.praise = [
    { ar: 'أحسنتِ!', en: 'Great job!' },
    { ar: 'رائع!', en: 'Wonderful!' },
    { ar: 'ممتاز يا توتي!', en: 'Well done, Toti!' },
    { ar: 'برافو!', en: 'Hooray!' }
  ];
})();
