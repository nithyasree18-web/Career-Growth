const careerSkills = {
    "Software Developer": [
        "C++ Programming",
        "Java Programming",
        "Problem Solving",
        "Data Structures"
    ],
    "Web Developer": [
        "HTML",
        "CSS",
        "JavaScript",
        "Responsive Design"
    ],
    "Data Scientist": [
        "Python",
        "Statistics",
        "Data Analysis",
        "Machine Learning"
    ],
    "Cybersecurity Analyst": [
        "Computer Networks",
        "Linux Basics",
        "Network Security",
        "Cybersecurity Fundamentals"
    ],
    "AI Engineer": [
        "Python",
        "Mathematics",
        "Machine Learning",
        "Artificial Intelligence"
    ]
};

function showPlan() {
    const name = document.getElementById("name").value.trim();
    const career = document.getElementById("career").value;
    const result = document.getElementById("result");

    if (name === "" || career === "") {
        alert("Please enter your name and select a career!");
        return;
    }

    const skills = careerSkills[career];

    // Build the result safely using DOM elements and textContent.
    result.replaceChildren();

    const greeting = document.createElement("h3");
    greeting.textContent = `Hello, ${name}!`;
    result.appendChild(greeting);

    const goal = document.createElement("h3");
    goal.textContent = `Your Career Goal: ${career}`;
    result.appendChild(goal);

    const skillsHeading = document.createElement("h3");
    skillsHeading.textContent = "Skills to Develop:";
    result.appendChild(skillsHeading);

    const skillList = document.createElement("ul");
    skills.forEach(function(skill) {
        const item = document.createElement("li");
        item.textContent = skill;
        skillList.appendChild(item);
    });
    result.appendChild(skillList);

    const roadmapHeading = document.createElement("h3");
    roadmapHeading.textContent = "Your Career Growth Roadmap:";
    result.appendChild(roadmapHeading);

    const roadmap = [
        "Learn the fundamental concepts.",
        "Develop technical skills.",
        "Complete practical projects.",
        "Earn relevant certifications.",
        "Build a professional portfolio.",
        "Prepare for job opportunities."
    ];

    const roadmapList = document.createElement("ol");
    roadmap.forEach(function(step) {
        const item = document.createElement("li");
        item.textContent = step;
        roadmapList.appendChild(item);
    });
    result.appendChild(roadmapList);

    const encouragement = document.createElement("h3");
    encouragement.textContent = "Keep Learning and Growing!";
    result.appendChild(encouragement);

    const message = document.createElement("p");
    message.textContent =
        "Your career journey starts today. Stay consistent and work towards your goals!";
    result.appendChild(message);
}
