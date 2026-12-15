// 1. Creatign a footer
const footer = document.createElement("footer");

// 2. Inserting copyright text in the footer:
const today = new Date();

const thisYear = today.getFullYear();
const copyright = document.createElement("p")

copyright.innerText = `© Gabriel Sandoval ${thisYear}`;
footer.appendChild(copyright);
document.body.appendChild(footer);

// 3. Creating a list of skills:
const skills = ([
    "Python", 
    "SQL",
    "Regex",
    "Pandas", 
    "Statsmodel",
    "PyMC",
    "Bambi",
    "SpaCy",
    "Matplotlib",
    "NumPy",
    "Scikit-Learn",
    "Plotly",
    "JavaScript", 
    "HTML", 
    "CSS", 
    "Git"
])

const skillsSection = document.querySelector("#Skills")
const skillsList = skillsSection.querySelector("ul")

for (let i = 0; i < skills.length; i++) {
    const skill = document.createElement("li");
    skill.innerText = skills[i]
    skillsList.appendChild(skill);
}

// Handling Messages
const messageForm = document.querySelector('form[name="leave_message"]')
messageForm.addEventListener("submit", (event) => {
    // Prevents the default refresh behavior of the submit btn
    event.preventDefault(); 

    const usersName = event.target.usersName.value;
    const usersEmail = event.target.usersEmail.value;
    const usersMessage = event.target.usersMessage.value;
    console.log(`Name: ${usersName}, Email: ${usersEmail}, Message: ${usersMessage}`);
    const messageSection = document.querySelector('#messages');
    const messageList = messageSection.querySelector("ul");
    const newMessage = document.createElement("li");
    newMessage.innerHTML = `
        <a href="mailto:${usersEmail}">${usersName}</a>
        <span>${usersMessage}</span>
    `;
    const removeButton = document.createElement("button");
    removeButton.innerText = "remove";
    removeButton.setAttribute("type", "button");
    removeButton.addEventListener("click", ()=> {
        const entry = removeButton.parentNode;
        entry.remove();
    });
    newMessage.appendChild(removeButton);
    messageList.appendChild(newMessage);
    messageForm.reset();
})

// Creating a fetch request to get my repos on GitHub 
fetch('https://api.github.com/users/squink-gs/repos')
    .then(response => {
        if(!response.ok) {
            throw new Error('Request failed');
        }
        return response.json(); // parses the response body as json
    })
    .then(repositories => {
        console.log(repositories);
        
        const projectSection = document.querySelector("#Projects");
        const projectList = projectSection.querySelector("ul"); 
        
        for (let i = 0; i < repositories.length; i++) {
            const project = document.createElement("li");
            project.innerText = repositories[i]["name"]
            projectList.appendChild(project)
        };
    })
    .catch(error => {
        console.error('An error occurred:', error);
    });


