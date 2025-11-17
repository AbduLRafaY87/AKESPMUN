const committees = [
    {
        name: "United Nations Security Council",
        image: "../Assets/Committees/UNSC.png",
        pdf: "/study-guides/unsc.pdf",
    },
    {
        name: "Disarmament and International Security Committee",
        image: "../Assets/Committees/DISEC.png",
        pdf: "/study-guides/disec.pdf",
    },
    {
        name: "Social, Humanitarian and Cultural Committee",
        image: "../Assets/Committees/SOCHUM.png",
        pdf: "/study-guides/sochum.pdf",
    },
    {
        name: "Special Political and Decolonization Committee",
        image: "../Assets/Committees/SPECPOL.png",
        pdf: "/study-guides/specpol.pdf",
    },
    {
        name: "Economic and Social Council",
        image: "../Assets/Committees/ECOSOC.png",
        pdf: "/study-guides/ecosoc.pdf",
    },
    {
        name: "United Nations Commission on the Status of Women",
        image: "../Assets/Committees/UNSCW.png",
        pdf: "/study-guides/uncsw.pdf",
    },
    {
        name: "United Nations Committee on Peacekeeping Operations",
        image: "../Assets/Committees/UNCOP.png",
        pdf: "/study-guides/uncop.pdf",
    },
    {
        name: "United Nations Office on Drugs and Crime",
        image: "../Assets/Committees/UNODC.png",
        pdf: "/study-guides/unodc.pdf",
    },
    {
        name: "United Nations Office for Outer Space Affairs",
        image: "../Assets/Committees/UNOOSA.png",
        pdf: "/study-guides/unoosa.pdf",
    },
    {
        name: "International Court of Justice",
        image: "../Assets/Committees/ICJ.png",
        pdf: "/study-guides/icj.pdf",
    },
    {
        name: "Economic and Financial Affairs Council Configuration",
        image: "../Assets/Committees/ECOFIN.png",
        pdf: "/study-guides/ecofin.pdf",
    },
    {
        name: "Pakistan National Assembly",
        image: "../Assets/Committees/PNA.png",
        pdf: "/study-guides/pna.pdf",
    },
];

const committeesContainer = document.getElementById('committeesContainer');

// Generate Cards
committees.forEach(committee => {
    const card = document.createElement('div');
    card.className = 'col-md-4 col-sm-6 col-12 mb-3';
    card.innerHTML = `
                <a href="${committee.pdf}" target="_blank" class="text-decoration-none">
                    <div class="committee-card border m-auto" data-tilt data-tilt-max="15" data-tilt-scale="1.01">
                        <img src="${committee.image}" alt="${committee.name}" class="img-fluid">
                        <div class="hover-overlay p-3">
                            <h4 class="mb-3">${committee.name}</h4>
                            <span class="btn btn-outline-light">Study Guide</span>
                        </div>
                    </div>
                </a>
            `;
    committeesContainer.appendChild(card);
});

// Apply VanillaTilt only on larger screens
function handleTiltEffect() {
    const committeeCards = document.querySelectorAll(".committee-card");
    
    if (window.innerWidth < 768) {
        // Destroy tilt effect on small screens
        committeeCards.forEach(card => {
            if (card.vanillaTilt) {
                card.vanillaTilt.destroy();
            }
        });
    } else {
        // Initialize tilt on larger screens
        VanillaTilt.init(committeeCards, {
            max: 15,
            scale: 1.01
        });
    }
}

// Initial call
handleTiltEffect();

// Re-apply on window resize
window.addEventListener('resize', handleTiltEffect);