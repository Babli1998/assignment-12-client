import React from "react";

const tips = [
  {
    id: 1,
    title: "Visa Requirements",
    content: "Most tourists require a visa to enter Bangladesh. Check the embassy website for the latest rules.",
  },
  {
    id: 2,
    title: "Currency and Payments",
    content: "The official currency is Bangladeshi Taka (BDT). Credit cards are accepted in major cities but carry cash for rural areas.",
  },
  {
    id: 3,
    title: "Local Customs",
    content: "Dress modestly, especially in rural and religious areas. Always greet with respect and avoid public displays of affection.",
  },
  {
    id: 4,
    title: "Health & Safety",
    content: "Drink bottled water only, avoid street food if unsure, and carry basic medications for common ailments.",
  },
];

const TravelTipsSafety = () => {
  return (
    <section className="travel-tips container mx-auto p-6 bg-gray-100 rounded">
      <h2 className="text-3xl font-bold mb-6 text-center">Travel Tips & Safety</h2>
      <div className="space-y-4 max-w-3xl mx-auto">
        {tips.map(({ id, title, content }) => (
          <div key={id} className="tip border-l-4 border-blue-600 bg-white p-4 rounded shadow">
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p>{content}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TravelTipsSafety;
