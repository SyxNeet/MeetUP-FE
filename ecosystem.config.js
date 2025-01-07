module.exports = {
    apps: [
      {
        name: 'meetup-fe',
        script: 'npm',
        args: 'start -p 8081',
        cwd: '/var/www/html/website',  // Đảm bảo thay đổi đường dẫn này cho đúng
        env: {
          NODE_ENV: "production",
          PORT: 8081, // Chạy trên port 8081
        },
        instances: '1',  // Tự động chạy tối đa số instances có sẵn
        exec_mode: 'cluster',  // Chạy ứng dụng theo chế độ cluster (cho phép load balancing)
        watch: false,  // Không theo dõi thay đổi trong production
      }
    ]
  };