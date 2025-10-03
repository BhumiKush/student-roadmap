const mustSkillsList = document.getElementById('mustSkills');
const optionalPathsList = document.getElementById('optionalPaths');

fetch('http://localhost:3000/api/roadmap')
.then(res => res.json())
.then(data => {
    data.MustHaveSkills.forEach(skill => {
        const li = document.createElement('li');
        li.textContent = skill;
        mustSkillsList.appendChild(li);
    });

    data.OptionalPaths.forEach(path => {
        const li = document.createElement('li');
        li.textContent = path;
        optionalPathsList.appendChild(li);
    });
})
.catch(err => console.error('Error fetching roadmap:', err));