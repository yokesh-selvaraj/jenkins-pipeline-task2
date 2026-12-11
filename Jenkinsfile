pipeline {
    agent any

    stages {

        stage('Build') {
            steps {
                echo 'Building Node.js Application'
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing Node.js Application'
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Application deployment stage'
            }
        }
    }
}
