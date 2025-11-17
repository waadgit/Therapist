document.addEventListener("DOMContentLoaded", function () {
    const cardData = [
        { title: " Anxiety", 
        description: "Feeling overwhelmed, restless, or constantly worried? Therapy can help you understand triggers and build tools to manage anxiety in healthy, empowering ways." },
        { title: " Depression", 
         description:  "Struggling to find motivation or joy in everyday life? You're not alone. Professional support can guide you through healing and emotional recovery."},
        { title: " Burnout", 
        description: "Exhausted from work, responsibilities, or life in general? Burnout is real—therapy provides space to recharge, set boundaries, and regain balance." }
    ];

    const container = document.getElementById("card-container");

    cardData.forEach(data => {
        const card = document.createElement("div");
        card.className = "bg-indigo-100 w-[350px] md:w-[500px] h-auto p-5 rounded-2xl shadow-md  ";
        
        card.innerHTML = `
            <h3 class="uppercase text-indigo-900 font-serif text-xl">${data.title}</h3>
            <p class="text-gray-700 text-lg leading-relaxed my-3">${data.description}</p>
            <button class="bg-indigo-900 text-indigo-100 capitalize  cursor-pointer text-xl
             px-5 py-3 rounded-xl hover:bg-indigo-100 hover:text-indigo-900
             hover:border-2 hover:border-2-indigo-200 ">
                discover
            </button>
        `;
        
        container.appendChild(card);
    });
});
