// The chat in the hero. Sample answers, not a live AI (the page says so).
// Each business: chat = [customer, assistant]. The first two play alone, the rest are buttons. saved = what the owner gets.
export const demo = {
  en: {
    pick: "Show me one for a", time: "11:47 pm", status: "AI assistant", ask: "Ask as a customer", again: "Play again", note: "Demo with sample answers.",
    items: [
      { id: "restaurant", tab: "Restaurant", name: "Your restaurant", saved: "Table for 4 saved. You were asleep.", cta: "Get this for my restaurant", msg: "Hi Ahmed, I want an AI assistant for my restaurant.",
        chat: [["Are you open tomorrow?", "Yes, from 1 pm to midnight. Would you like to book a table?"], ["Yes, 4 people at 8", "Done: tomorrow, 8 pm, 4 people. Which name should I write?"], ["Do you have vegetarian food?", "Yes. I can send you the vegetarian part of the menu now."], ["عندكم توصيل؟", "أيوه، بنوصّل. ابعتلي عنوانك وأقولك الوقت والتكلفة."]] },
      { id: "clinic", tab: "Clinic", name: "Your clinic", saved: "Appointment request saved for your team.", cta: "Get this for my clinic", msg: "Hi Ahmed, I want an AI assistant for my clinic.",
        chat: [["Can I see the dentist this week?", "There is a free time on Tuesday at 5 pm and Thursday at 7 pm."], ["Tuesday please", "Noted: Tuesday, 5 pm. The clinic will confirm in the morning."], ["Where are you?", "Here is our location on the map. There is parking in front of the building."], ["I have a medical question", "A person from the clinic should answer that. I will pass them your message now."]] },
      { id: "diving", tab: "Diving centre", name: "Your diving centre", saved: "Request for 2 divers saved. You were asleep.", cta: "Get this for my diving centre", msg: "Hi Ahmed, I want an AI assistant for my diving centre.",
        chat: [["Hi! Can a beginner dive with you?", "Yes. You start with an introduction dive with an instructor. No certificate needed."], ["Great, 2 people on Friday", "Friday, 2 people. The team will confirm the time. Which hotel are you in?"], ["What should I bring?", "Swimwear and a towel. The diving gear is here."], ["Sprechen Sie Deutsch?", "Ja, wir können auf Deutsch schreiben. Wie kann ich helfen?"]] },
      { id: "shop", tab: "Shop", name: "Your shop", saved: "New order saved. You were asleep.", cta: "Get this for my shop", msg: "Hi Ahmed, I want an AI assistant for my shop.",
        chat: [["Do you have this in black, size L?", "Yes, black in L is in stock. Shall I keep one for you?"], ["Yes, deliver to October", "Done. You pay when it arrives. Please send me your address."], ["Where is my order?", "It left today. I will message you when the driver is close."], ["I want to talk to a person", "Of course. I will tell the team, and they will write to you here."]] },
    ],
  },
  ar: {
    pick: "ورّيني واحد لـ", time: "11:47 م", status: "مساعد ذكي", ask: "اسأل كأنك عميل", again: "من الأول", note: "تجربة بردود نموذجية.",
    items: [
      { id: "restaurant", tab: "مطعم", name: "مطعمك", saved: "اتحجزت طاولة لـ 4، وانت نايم.", cta: "عايز واحد لمطعمي", msg: "أهلًا أحمد، عايز مساعد ذكي لمطعمي.",
        chat: [["فاتحين بكرة؟", "أيوه، من 1 الظهر لحد 12 بالليل. تحب أحجزلك طاولة؟"], ["آه، 4 أشخاص الساعة 8", "تمام: بكرة الساعة 8، 4 أشخاص. الحجز باسم مين؟"], ["عندكم أكل نباتي؟", "أيوه. أقدر أبعتلك الأصناف النباتية من المنيو دلوقتي."], ["Do you deliver?", "Yes, we do. Send me your address and I will tell you the time and cost."]] },
      { id: "clinic", tab: "عيادة", name: "عيادتك", saved: "طلب الموعد اتسجل لفريقك.", cta: "عايز واحد لعيادتي", msg: "أهلًا أحمد، عايز مساعد ذكي لعيادتي.",
        chat: [["ممكن ميعاد مع دكتور الأسنان الأسبوع ده؟", "فيه ميعاد فاضي الثلاثاء 5 مساءً، والخميس 7 مساءً."], ["الثلاثاء لو سمحت", "سجلت: الثلاثاء 5 مساءً. العيادة هتأكد معاك الصبح."], ["العنوان فين؟", "ده مكاننا على الخريطة. فيه ركنة قدام المبنى."], ["عندي سؤال طبي", "السؤال ده لازم حد من العيادة يرد عليه. هبعتلهم رسالتك دلوقتي."]] },
      { id: "diving", tab: "مركز غوص", name: "مركز الغوص بتاعك", saved: "اتسجل طلب غوص لشخصين، وانت نايم.", cta: "عايز واحد لمركز الغوص", msg: "أهلًا أحمد، عايز مساعد ذكي لمركز الغوص بتاعي.",
        chat: [["ينفع مبتدئ يغوص معاكم؟", "أيوه. بتبدأ بغوصة تعريفية مع مدرب، ومن غير شهادة."], ["تمام، شخصين يوم الجمعة", "الجمعة، شخصين. الفريق هيأكد الساعة. إنتو في أنهي فندق؟"], ["أجيب معايا إيه؟", "لبس بحر وفوطة. معدات الغوص موجودة عندنا."], ["Do you speak English?", "Yes, we can write in English. How can I help?"]] },
      { id: "shop", tab: "متجر", name: "متجرك", saved: "طلب جديد اتسجل، وانت نايم.", cta: "عايز واحد لمتجري", msg: "أهلًا أحمد، عايز مساعد ذكي لمتجري.",
        chat: [["عندكم ده أسود مقاس L؟", "أيوه، الأسود L موجود. أحجزلك واحد؟"], ["آه، والتوصيل لأكتوبر", "تمام. الدفع عند الاستلام. ابعتلي العنوان لو سمحت."], ["طلبي وصل فين؟", "خرج النهارده. هبعتلك أول ما المندوب يقرّب."], ["عايز أكلم حد", "أكيد. هبلّغ الفريق وهيكتبولك هنا."]] },
    ],
  },
};
