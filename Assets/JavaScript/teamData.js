// Team data
const teamData = [
    {
      department: "Executive Board",
      members: [
        { name: "Syed Ali Arish", role: "Secretary General", image: "../assets/team/teamOne.webp" },
        { name: "Saad Ahmed", role: "Director General", image: "../assets/team/teamTwo.jpg" },
        { name: "Hasnain Bin Rashid", role: "Deputy Director General", image: "../assets/team/teamThree.webp" },
        { name: "Muhammad Zubair Ahmed", role: "Patron", image: "../assets/team/teamFive.webp" },
        { name: "M.Ayan Yasir", role: "Under Secretary General", image: "../assets/team/teamFour.webp" },
        { name: "Ayesha Tanveer", role: "Under Secretary General", image: "../assets/team/teamSix.webp" },
        { name: "Mustufa Malik", role: "Under Secretary General", image: "../assets/team/teamSeven.webp" },
        { name: "Aniqa Kamran", role: "Under Secretary General", image: "../assets/team/teamEight.webp" },
      ],
    },
    {
      department: "DEPARTMENT DIRECTORS",
      members: [
        { name: "Maham Zubairi", role: "HOPITALITY", image: "../assets/team/teamNine.jpg" },
        { name: "Waniya Khayyam", role: "IT & Design", image: "../assets/team/teamTen.jpg" },
        { name: "Anas Raza", role: "Media & Photography", image: "../assets/team/teamEleven.jpg" },
        { name: "Hasan Sheikh", role: "Social Media", image: "../assets/team/teamTwelve.jpg" },
      ],
    },
  ];

  // Function to render team members
  function renderTeam() {
    const teamContainer = document.getElementById('team-container');
    
    teamData.forEach(team => {
      // Create department section
      const departmentSection = document.createElement('div');
      departmentSection.className = 'pb-5';
      
      // Add department title
      const departmentTitle = document.createElement('h2');
      departmentTitle.className = 'department-title';
      departmentTitle.textContent = team.department;
      departmentSection.appendChild(departmentTitle);
      
      // Create grid for team members
      const membersGrid = document.createElement('div');
      membersGrid.className = 'row g-4';
      
      // Add team members
      team.members.forEach(member => {
        const memberCol = document.createElement('div');
        memberCol.className = 'col-sm-6 col-md-4 col-lg-3';
        
        memberCol.innerHTML = `
          <div class="team-member">
            <img src="${member.image}" alt="${member.name}" class="img-fluid">
            <div class="member-info">
              <h3 class="member-name">${member.name}</h3>
              <p class="member-role">${member.role}</p>
            </div>
          </div>
        `;
        
        membersGrid.appendChild(memberCol);
      });
      
      departmentSection.appendChild(membersGrid);
      teamContainer.appendChild(departmentSection);
    });
  }
  
  // Render team on page load
  document.addEventListener('DOMContentLoaded', renderTeam);