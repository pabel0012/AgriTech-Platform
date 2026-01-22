# 🔗 Integration & Deployment Guide

## Overview
This guide explains how to integrate the threading implementation into your existing Chat System and deploy it to production.

---

## 📋 Pre-Integration Checklist

Before deploying, verify:

- [ ] Java 11+ installed
- [ ] Maven 3.6+ installed
- [ ] MySQL database running
- [ ] Port 8080 available
- [ ] Git repository up to date

---

## 🔧 Integration Steps

### Step 1: Pull Latest Changes

```bash
# Navigate to project
cd "c:\Users\munmu\Downloads\AOP Project (2)\AOP Project"

# Pull latest code
git pull origin main

# Or view what was changed
git status
```

### Step 2: Verify New Files

The following files have been created/modified:

**Created Files**:
```
Backend/src/main/java/com/example/assignment/config/AsyncConfig.java
Backend/src/main/java/com/example/assignment/config/WebSocketConfig.java
Backend/src/main/java/com/example/assignment/chat/service/ChatSessionManager.java
Backend/src/main/java/com/example/assignment/chat/service/ThreadPoolMonitoringService.java
Backend/THREADING_IMPLEMENTATION.md
Backend/TESTING_GUIDE.md
```

**Modified Files**:
```
Backend/src/main/java/com/example/assignment/AssignmentApplication.java
Backend/src/main/java/com/example/assignment/chat/service/ChatService.java
Backend/src/main/java/com/example/assignment/chat/controller/WebSocketChatController.java
```

### Step 3: Clean Build

```bash
cd Backend

# Clean old builds
mvn clean

# Install dependencies
mvn install -DskipTests

# Build the project
mvn compile
```

### Step 4: Run Tests

```bash
# Run existing tests
mvn test

# If tests fail, check:
# 1. Database connection
# 2. Port conflicts
# 3. Java version compatibility
```

### Step 5: Start the Application

```bash
# Option 1: Using Maven
mvn spring-boot:run

# Option 2: Direct Java execution
java -jar target/assignment-0.0.1-SNAPSHOT.jar

# Option 3: IDE (IntelliJ/Eclipse)
# Run AssignmentApplication.main()
```

### Expected Startup Output

```
╔════════════════════════════════════════════════════════════╗
║     🌾 Agriculture Chat System with Threading Support 🌾     ║
╚════════════════════════════════════════════════════════════╝

✅ System Started Successfully!

✅ Chat Thread Pool Initialized:
   📊 Core Pool Size: 8
   📈 Max Pool Size: 16
   🎯 Queue Capacity: 500
   ⏱️  Keep Alive Time: 60 seconds

✅ WebSocket Thread Pool Initialized:
   📊 Core Pool Size: 16
   📈 Max Pool Size: 32
   🎯 Queue Capacity: 1000

✅ Notification Thread Pool Initialized:
   📊 Core Pool Size: 4
   📈 Max Pool Size: 8
   🎯 Queue Capacity: 2000

✅ Client Inbound Channel Configured with Thread Pool:
   📊 Core threads: 16
   📈 Max threads: 32
   🎯 Queue capacity: 500

✅ Client Outbound Channel Configured with Thread Pool:
   📊 Core threads: 16
   📈 Max threads: 32
   🎯 Queue capacity: 1000

✅ STOMP Endpoints Registered:
   🔗 WebSocket: ws://localhost:8080/ws
   💓 Heartbeat: 10000ms
```

---

## 🧪 Quick Verification

After startup, verify threading is working:

### Test 1: WebSocket Endpoint

```bash
# In PowerShell or terminal
curl -i -N `
  -H "Connection: Upgrade" `
  -H "Upgrade: websocket" `
  http://localhost:8080/ws

# Expected: Connection upgrade request successful
```

### Test 2: Health Check

```bash
curl http://localhost:8080/api/health

# Expected: {"status":"UP"}
```

### Test 3: Send Test Message

```bash
curl -X POST http://localhost:8080/api/chat/messages `
  -H "Content-Type: application/json" `
  -d '{
    "senderId": 1,
    "senderName": "TestFarmer",
    "receiverId": 2,
    "receiverName": "TestExpert",
    "content": "Hello, testing threading!"
  }'

# Expected: Message saved with ID
```

---

## 🐳 Docker Deployment

### Build Docker Image

```dockerfile
# Dockerfile
FROM openjdk:11-jre-slim

WORKDIR /app

# Copy built JAR
COPY Backend/target/assignment-0.0.1-SNAPSHOT.jar app.jar

# Expose port
EXPOSE 8080

# JVM options
ENV JAVA_OPTS="-Xmx1g -Xms512m"

# Start application
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Build and Run

```bash
# Build image
docker build -t agriculture-chat:1.0 -f Dockerfile .

# Run container
docker run -d \
  --name agriculture-chat \
  -p 8080:8080 \
  -e SPRING_DATASOURCE_URL=jdbc:mysql://mysql:3306/agriculture_db \
  -e SPRING_DATASOURCE_USERNAME=root \
  -e SPRING_DATASOURCE_PASSWORD=your_password \
  agriculture-chat:1.0

# View logs
docker logs -f agriculture-chat
```

### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  # MySQL Database
  mysql:
    image: mysql:8.0
    container_name: agriculture-mysql
    environment:
      MYSQL_ROOT_PASSWORD: root_password
      MYSQL_DATABASE: agriculture_db
      MYSQL_USER: agri_user
      MYSQL_PASSWORD: agri_password
    volumes:
      - mysql_data:/var/lib/mysql
    ports:
      - "3306:3306"
    networks:
      - agriculture-network

  # Backend API with Threading
  backend:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: agriculture-backend
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://mysql:3306/agriculture_db
      SPRING_DATASOURCE_USERNAME: agri_user
      SPRING_DATASOURCE_PASSWORD: agri_password
      SPRING_JPA_HIBERNATE_DDL_AUTO: update
    ports:
      - "8080:8080"
    depends_on:
      - mysql
    networks:
      - agriculture-network
    restart: unless-stopped

  # Frontend (Optional)
  frontend:
    build:
      context: ./Frontend
      dockerfile: Dockerfile
    container_name: agriculture-frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend
    networks:
      - agriculture-network
    restart: unless-stopped

volumes:
  mysql_data:

networks:
  agriculture-network:
    driver: bridge
```

### Deploy with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

---

## ☁️ Cloud Deployment

### Azure Deployment

```bash
# 1. Login to Azure
az login

# 2. Create resource group
az group create --name agriculture-rg --location eastus

# 3. Create App Service Plan
az appservice plan create \
  --name agriculture-plan \
  --resource-group agriculture-rg \
  --sku B2

# 4. Create Web App
az webapp create \
  --resource-group agriculture-rg \
  --plan agriculture-plan \
  --name agriculture-chat-app \
  --runtime "JAVA|11"

# 5. Deploy JAR
az webapp deployment source config-zip \
  --resource-group agriculture-rg \
  --name agriculture-chat-app \
  --src target/assignment-0.0.1-SNAPSHOT.jar
```

### AWS Deployment

```bash
# 1. Create Elastic Beanstalk app
eb create agriculture-chat-env

# 2. Deploy
eb deploy

# 3. View logs
eb logs

# 4. Open in browser
eb open
```

---

## 📊 Production Configuration

### application-prod.properties

```properties
# Server Configuration
server.port=8080
server.servlet.context-path=/api

# Database Configuration
spring.datasource.url=jdbc:mysql://prod-db-host:3306/agriculture_db
spring.datasource.username=prod_user
spring.datasource.password=${DB_PASSWORD}
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.minimum-idle=5

# JPA Configuration
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# Logging
logging.level.root=INFO
logging.level.com.example.assignment=INFO
logging.file.name=logs/application.log
logging.file.max-size=10MB
logging.file.max-history=30

# WebSocket Configuration
spring.websocket.message-broker.enabled=true

# Thread Pool Monitoring
management.endpoints.web.exposure.include=health,metrics,info
management.endpoint.health.show-details=when-authorized
```

### Run with Production Profile

```bash
# Using Maven
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=prod"

# Using Java
java -Dspring.profiles.active=prod -jar target/assignment-0.0.1-SNAPSHOT.jar

# Using environment variable
export SPRING_PROFILES_ACTIVE=prod
java -jar target/assignment-0.0.1-SNAPSHOT.jar
```

---

## 🔍 Monitoring Setup

### Enable Metrics Endpoint

```properties
# Add to application.properties
management.endpoints.web.exposure.include=health,metrics,info,threaddump
management.endpoint.metrics.enabled=true
management.metrics.export.simple.enabled=true
```

### Get Metrics

```bash
# View all metrics
curl http://localhost:8080/actuator/metrics

# View specific metric (thread count)
curl http://localhost:8080/actuator/metrics/jvm.threads.live

# View thread dump
curl http://localhost:8080/actuator/threaddump
```

### Prometheus Integration

```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'agriculture-chat'
    static_configs:
      - targets: ['localhost:8080']
    metrics_path: '/actuator/prometheus'
```

---

## 🚨 Health Checks

### Configure Health Endpoint

```java
@RestController
@RequestMapping("/api/health")
public class HealthCheckController {
    
    @Autowired
    private ThreadPoolMonitoringService monitoringService;
    
    @Autowired
    private ChatSessionManager sessionManager;
    
    @GetMapping
    public ResponseEntity<?> health() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("timestamp", LocalDateTime.now());
        
        // Add thread pool stats
        health.put("threadPools", monitoringService.getAllThreadPoolStats());
        
        // Add session stats
        health.put("sessions", sessionManager.getSessionStatistics());
        
        return ResponseEntity.ok(health);
    }
}
```

### Test Health

```bash
curl http://localhost:8080/api/health | jq .
```

---

## 🔐 Security Considerations

### Enable HTTPS

```properties
# application-prod.properties
server.ssl.key-store=classpath:keystore.p12
server.ssl.key-store-password=${KEYSTORE_PASSWORD}
server.ssl.key-store-type=PKCS12
server.ssl.key-alias=tomcat
```

### WebSocket Security

```java
@Configuration
public class WebSocketSecurityConfig {
    
    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http.authorizeRequests()
            .antMatchers("/ws/**").permitAll()
            .anyRequest().authenticated()
            .and()
            .csrf().disable();
    }
}
```

---

## 📈 Performance Tuning

### JVM Options

```bash
# For production servers
java -Xms2g -Xmx4g \
  -XX:+UseG1GC \
  -XX:MaxGCPauseMillis=200 \
  -XX:+ParallelRefProcEnabled \
  -jar target/assignment-0.0.1-SNAPSHOT.jar
```

### Database Connection Pool

```properties
# Increase for high concurrency
spring.datasource.hikari.maximum-pool-size=30
spring.datasource.hikari.minimum-idle=10
spring.datasource.hikari.connection-timeout=20000
spring.datasource.hikari.idle-timeout=300000
```

### Thread Pool Tuning

Edit `AsyncConfig.java` based on your CPU:

```java
// For 8-core CPU
int corePoolSize = 8;
int maxPoolSize = 16;
int queueCapacity = 1000;
```

---

## 🔄 Rollback Plan

If issues occur:

### Quick Rollback

```bash
# 1. Stop current deployment
docker-compose stop backend
# or
pkill -f "spring-boot"

# 2. Revert code
git checkout HEAD~1

# 3. Rebuild
mvn clean package

# 4. Restart
docker-compose start backend
# or
java -jar target/assignment-old-version.jar
```

### Gradual Rollout

```bash
# Deploy new version to 10% of users
kubectl set image deployment/agriculture-backend \
  backend=agriculture-chat:1.1 \
  --record

# Monitor for issues
kubectl logs -f deployment/agriculture-backend

# If successful, rollout to 100%
kubectl rollout resume deployment/agriculture-backend

# If issues, rollback
kubectl rollout undo deployment/agriculture-backend
```

---

## ✅ Post-Deployment Checklist

After deployment, verify:

- [ ] Application starts without errors
- [ ] WebSocket connections work
- [ ] Messages are delivered correctly
- [ ] Thread pools are active
- [ ] Database queries succeed
- [ ] Logging is properly configured
- [ ] Metrics endpoint responds
- [ ] Health check passes
- [ ] Load test completes successfully
- [ ] No memory leaks detected

---

## 📞 Support & Troubleshooting

### Common Deployment Issues

| Issue | Solution |
|-------|----------|
| **Port already in use** | `netstat -ano \| findstr :8080` then kill process |
| **Database connection fails** | Verify DB credentials and network |
| **OutOfMemory error** | Increase Xmx: `-Xmx4g` |
| **Thread pool timeout** | Increase queue capacity or thread count |
| **WebSocket connection fails** | Check firewall, verify ws:// endpoint |

### Debug Logs

```bash
# Tail logs
tail -f logs/application.log

# Filter for threading
grep "Thread Pool" logs/application.log

# Filter for WebSocket
grep "STOMP\|WebSocket" logs/application.log

# Filter for errors
grep "ERROR" logs/application.log
```

---

## 🎯 Success Criteria

Deployment is successful when:

✅ Application starts within 30 seconds  
✅ All endpoints respond with status 200  
✅ WebSocket connections are established  
✅ Messages are delivered within 500ms  
✅ Thread pool utilization < 80%  
✅ No error logs in first 5 minutes  
✅ CPU usage < 50% at idle  
✅ Memory usage stable  

---

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [WebSocket STOMP Protocol](https://stomp.github.io/)
- [Docker Documentation](https://docs.docker.com/)
- [Kubernetes Deployment](https://kubernetes.io/docs/tasks/run-application/)
- [Azure App Service](https://learn.microsoft.com/en-us/azure/app-service/)

---

**🚀 Your threading implementation is ready for production deployment! 🚀**

**Follow these steps to ensure a smooth and successful deployment.**
