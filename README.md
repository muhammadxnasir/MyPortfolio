Muhammad Nasir — Personal Portfolio

A responsive personal portfolio website built with HTML, modular SCSS, and JavaScript. This project is containerized using a Dockerfile for local deployment and deployed publicly via GitHub Pages.

Live Links

- GitHub Repository: https://github.com/muhammadxnasir/MyPortfolio
- Live Website (GitHub Pages): https://muhammadxnasir.github.io/MyPortfolio/

Project Structure:

tportfolio/
├── css/            (Compiled CSS output)
├── js/             (Interactive scripts)
├── scss/           (Modular SCSS stylesheets)
├── index.html      (Main portfolio page)
├── Dockerfile      (Docker build instructions)
├── package.json    (Project metadata and Sass dependencies)
└── README.md       (Project documentation)

Run Locally with Docker

Clone the repository and navigate into the project folder:

    git clone https://github.com/muhammadxnasir/MyPortfolio.git
    cd MyPortfolio

Build the Docker image:

    sudo docker build -t tportfolio .

Run the container on port 8080:

    sudo docker run -d -p 8080:80 --name portfolio-site tportfolio

Verify the container is running:

    sudo docker ps

Open your browser and visit:

    http://localhost:8080

Stop the Container

    sudo docker stop portfolio-site

Deployment

This site is deployed automatically from the main branch (/(root)) using GitHub Pages.
