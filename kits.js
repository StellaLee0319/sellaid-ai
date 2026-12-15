// SellAId.ai Prompt Kits. 새 키트는 이 배열 맨 아래에 객체를 하나 추가하면 목록과 상세 페이지에 바로 나옵니다.
// blocks: 복사 박스(label 제목, text 프롬프트). checklist: 체크리스트(없으면 []).
window.KITS = [
 {
  id: "product-description-3-step",
  title: "The 3-step product description prompt",
  category: "Product page",
  summary: "Stop writing product descriptions by hand. Feed AI the raw material, rewrite as benefits, then add proof.",
  minutes: 10,
  published: "2026-12-15",
  blocks: [
   { label: "Step 1 — Feed AI the raw material", text: "Here is my raw material:\n- Product specs: [paste]\n- My top 5 reviews: [paste]\n- My #1 competitor's product page: [paste]\n\nRead all of it before writing anything." },
   { label: "Step 2 — Rewrite as benefits", text: "Rewrite this as benefits. 3 bullets. One objection answered." },
   { label: "Step 3 — Add proof and urgency", text: "Add proof and urgency: real numbers, a clear guarantee, and one reason to buy now." }
  ],
  checklist: ["Benefits, not features", "Buyer words from real reviews", "The #1 objection answered", "Proof in numbers", "A clear buy-now reason"]
 },
 {
  id: "seller-quick-prompts",
  title: "7 quick prompts for everyday selling",
  category: "Starter pack",
  summary: "Short, copy-ready prompts for product pages, reviews, ads, emails, FAQ, competitors and pricing tests.",
  minutes: 5,
  published: "2026-12-15",
  blocks: [
   { label: "01 · Product page", text: "Rewrite these features as 3 benefits. Answer the #1 objection. Keep it under 80 words." },
   { label: "02 · Reviews", text: "Read these 20 reviews. List the 5 phrases buyers repeat most. Use them in my headline." },
   { label: "03 · Ad angles", text: "Give me 10 ad angles for this product: pain, proof, curiosity, comparison, mistake." },
   { label: "04 · Email", text: "Write a 3-email abandoned-cart sequence. Friendly, not pushy. One clear CTA each." },
   { label: "05 · FAQ", text: "Turn these support questions into an FAQ that removes buying fear. Short answers only." },
   { label: "06 · Competitor", text: "Compare my page with this competitor. Where do they win? What can I copy ethically?" },
   { label: "07 · Pricing test", text: "Suggest 3 price tests for this product and what conversion change would make each worth it." }
  ],
  checklist: []
 }
];
