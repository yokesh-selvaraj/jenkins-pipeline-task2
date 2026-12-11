pipeline {
    agent any

    tools {
        nodejs 'NodeJs-22'
    }

    stages {

        stage('Build') {
            steps {
                echo 'Building Node.js Application...'
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing Node.js Application...'
                sh '''
                    node -v
                    npm -v
                    npm test
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo 'Preparing application for Docker deployment...'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker Image...'
                sh '''
                    docker build -t nodejs-jenkins-app:latest .
                '''
            }
        }

        stage('Container Deployment') {
            steps {
                echo 'Deploying Node.js Container...'

                sh '''
                    docker rm -f nodejs-jenkins-container || true

                    docker run -d \
                        --name nodejs-jenkins-container \
                        -p 3000:3000 \
                        --restart unless-stopped \
                        nodejs-jenkins-app:latest
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check Console Output.'
        }

        always {
            echo 'Jenkins Pipeline execution finished.'
        }
    }
}
