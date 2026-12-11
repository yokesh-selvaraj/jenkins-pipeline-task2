
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    stages {

        stage('Build') {
            steps {
                echo 'Building Node.js Application...'

                sh '''
                    echo "Checking Node.js version..."
                    node -v
                    npm -v

                    echo "Installing dependencies..."
                    npm install
                '''
            }
        }

        stage('Test') {
            steps {
                echo 'Testing Node.js Application...'

                sh '''
                    echo "Verifying Node.js configuration..."
                    node -v
                    npm -v
                    which node

                    echo "Running application tests..."
                    npm test
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying Node.js Application...'

                sh '''
                    echo "Deployment stage completed successfully."
                '''
            }
        }
    }

    post {
        success {
            echo 'All pipeline stages completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check Console Output.'
        }

        always {
            echo 'Jenkins Pipeline execution finished.'
        }
    }
}

