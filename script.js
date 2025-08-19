
let jobs = JSON.parse(localStorage.getItem('jobs')) || [
    { id: 1, title: 'Web Developer', company: 'Tech Solutions', location: 'New York, NY', description: 'We are looking for a skilled Web Developer...', salary: '$70,000 - $90,000', posted: '2 days ago' },
    { id: 2, title: 'UX/UI Designer', company: 'Creative Co.', location: 'San Francisco, CA', description: 'Join our team as a UX/UI Designer...', salary: '$65,000 - $85,000', posted: '4 days ago' },
    { id: 3, title: 'Data Analyst', company: 'Data Insights', location: 'Chicago, IL', description: 'Analyze data and provide valuable insights...', salary: '$60,000 - $80,000', posted: '1 week ago' }
];

let users = JSON.parse(localStorage.getItem('users')) || [];


const saveData = () => {
    localStorage.setItem('jobs', JSON.stringify(jobs));
    localStorage.setItem('users', JSON.stringify(users));
};


const renderJobs = (jobList) => {
    const jobListContainer = document.getElementById('jobList');
    if (!jobListContainer) return; 

    jobListContainer.innerHTML = '';
    jobList.forEach(job => {
        const jobCard = `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card p-3 job-card" onclick="showJobDetails(${job.id})">
                    <h5 class="card-title">${job.title}</h5>
                    <p class="card-text mb-1">${job.company}</p>
                    <p class="card-text text-muted mb-2">${job.location}</p>
                    <span class="badge bg-secondary">${job.posted}</span>
                </div>
            </div>
        `;
        jobListContainer.innerHTML += jobCard;
    });
};


const searchJobs = () => {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase();
    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm) ||
        job.company.toLowerCase().includes(searchTerm) ||
        job.location.toLowerCase().includes(searchTerm)
    );
    renderJobs(filteredJobs);
};



const checkAuth = () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const path = window.location.pathname;

    if (!currentUser && (path.includes('index.html') || path.includes('post-job.html') || path.includes('job-details.html'))) {
        window.location.href = 'login.html';
    }
};

const handleLogout = () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
};

const handleLogin = (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'index.html';
    } else {
        alert('Invalid email or password.');
    }
};

const handleRegister = (e) => {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    if (users.find(u => u.email === email)) {
        alert('This email is already registered.');
        return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    saveData();

    window.location.href = 'login.html';
};

const handlePostJob = (e) => {
    e.preventDefault();

    const newJob = {
        id: jobs.length > 0 ? jobs[jobs.length - 1].id + 1 : 1,
        title: document.getElementById('jobTitle').value,
        company: document.getElementById('companyName').value,
        location: document.getElementById('jobLocation').value,
        salary: document.getElementById('jobSalary').value || 'Not specified',
        description: document.getElementById('jobDescription').value,
        posted: 'Just now'
    };

    jobs.push(newJob);
    saveData();
    alert('Job posted successfully!');
    window.location.href = 'index.html';
};


const showJobDetails = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
        localStorage.setItem('currentJobId', JSON.stringify(jobId));
        window.location.href = 'job-details.html';
    }
};

const renderJobDetails = () => {
    const jobDetailsContainer = document.getElementById('jobDetailsContainer');
    if (!jobDetailsContainer) return;

    const jobId = JSON.parse(localStorage.getItem('currentJobId'));
    const job = jobs.find(j => j.id === jobId);

    if (job) {
        const detailsHtml = `
            <h2>${job.title}</h2>
            <p class="text-muted">${job.company} - ${job.location}</p>
            <hr>
            <h5>Job Description</h5>
            <p>${job.description}</p>
            <h5>Salary</h5>
            <p>${job.salary}</p>
            <!-- Changed 'onclick' to trigger the modal -->
            <button class="btn btn-dark mt-3" data-bs-toggle="modal" data-bs-target="#applyModal">Apply Now</button>
        `;
        jobDetailsContainer.innerHTML = detailsHtml;

        const applyForm = document.getElementById('applyForm');
        if (applyForm) {
            applyForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const modal = bootstrap.Modal.getInstance(document.getElementById('applyModal'));
                modal.hide();
                alert('Your application has been submitted!');
                window.location.href = 'index.html';
            });
        }
    } else {
        jobDetailsContainer.innerHTML = '<p>Job not found.</p>';
    }
};


document.addEventListener('DOMContentLoaded', () => {
    checkAuth();

    const path = window.location.pathname;

    if (path.includes('index.html')) {
        renderJobs(jobs);
        document.getElementById('searchButton').addEventListener('click', searchJobs);
        document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    }

    if (path.includes('login.html')) {
        document.getElementById('loginForm').addEventListener('submit', handleLogin);
    }

    if (path.includes('register.html')) {
        document.getElementById('registerForm').addEventListener('submit', handleRegister);
    }
    
    if (path.includes('post-job.html')) {
        document.getElementById('postJobForm').addEventListener('submit', handlePostJob);
    }

    if (path.includes('job-details.html')) {
        renderJobDetails();
    }
});
