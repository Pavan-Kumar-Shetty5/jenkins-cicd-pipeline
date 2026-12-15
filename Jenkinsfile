

pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Using local project files...'
            }
        }

        stage('Build Docker Image') {
            steps {
                dir('/workspace/app') {
                    sh 'docker build -t jenkins-cicd-app .'
                }
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'docker rm -f jenkins-test || true'
                sh 'docker run -d -p 3000:3000 --name jenkins-test jenkins-cicd-app'
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'docker ps'
            }
        }
    }
}
