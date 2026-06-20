const topics = [
  { name: "Backend Development", icon: "⌁", color: "#cfff47", cards: [
    ["What happens when a user sends an HTTP request to a backend server?", "The request reaches a load balancer or gateway. The backend parses it, authenticates the user, runs business logic, queries databases or services, and returns an HTTP response."],
    ["What is the difference between REST and gRPC?", "REST usually uses HTTP with JSON and is easy for web APIs. gRPC uses HTTP/2 and Protocol Buffers, making it faster and well suited to internal microservice communication."],
    ["What is idempotency?", "An operation is idempotent when calling it multiple times has the same effect as calling it once. GET is idempotent; payment APIs often use idempotency keys to avoid duplicate charges."],
    ["How do you design a login system?", "Store hashed passwords, authenticate credentials, return a session or JWT, validate it on later requests, and protect sensitive endpoints with authorization checks."],
    ["JWT vs session-based authentication?", "JWT stores claims in a signed token and is stateless on the server. Session auth stores session data server-side, often in Redis or a database. JWT scales easily; sessions are easier to revoke."],
    ["How do you handle API versioning?", "Use URL versioning such as /api/v1/users, header-based versioning, or backward-compatible schema changes. The key is not breaking existing clients."],
    ["How do you prevent duplicate requests?", "Use idempotency keys, unique constraints, request deduplication, or distributed locks depending on the scenario."],
    ["What is connection pooling?", "It reuses database or network connections instead of creating one for every request. This improves performance and avoids overwhelming the database."],
    ["How do you improve slow API performance?", "Profile first. Then optimize queries, add indexes, cache repeated results, reduce network calls, batch requests, use async processing, and remove unnecessary computation."],
    ["What is middleware?", "Code that runs before or after request handling—for example logging, authentication, rate limiting, error handling, or request validation."]
  ]},
  { name: "Database & Storage", icon: "◫", color: "#ffb3d1", cards: [
    ["SQL vs NoSQL?", "SQL databases suit structured data, strong consistency, and complex queries. NoSQL databases suit flexible schemas, high scalability, and specific access patterns."],
    ["When would you choose PostgreSQL?", "When you need relational data, transactions, joins, constraints, indexing, JSON support, and strong correctness."],
    ["When would you choose MongoDB?", "When data is document-like, schemas change frequently, and queries usually fetch whole documents instead of using complex joins."],
    ["What is database indexing?", "An index is a data structure that speeds reads by avoiding full table scans. It costs storage and makes writes slower."],
    ["Why can too many indexes be bad?", "Every insert, update, or delete must also update the indexes, so write performance becomes slower."],
    ["What is a transaction?", "A group of operations that should succeed or fail together. Reliable transactions follow ACID properties."],
    ["What are ACID properties?", "Atomicity, Consistency, Isolation, and Durability. Together they make database transactions reliable."],
    ["What is an isolation level?", "It controls how much one transaction can see changes made by another. Higher isolation improves correctness but may reduce performance."],
    ["What is optimistic locking?", "Update only if a version number has not changed. If it has, retry or fail instead of locking the data first."],
    ["What is pessimistic locking?", "Lock data before modifying it so other transactions cannot change it at the same time."],
    ["How do you handle database bottlenecks?", "Add indexes, optimize queries, cache results, use read replicas, shard, denormalize carefully, or move heavy work to async jobs."],
    ["What is database sharding?", "Splitting data across databases using a key such as user ID. It improves scalability but adds complexity."],
    ["What is replication?", "Copying data from one database node to others to improve read scalability and availability."],
    ["Vertical vs horizontal scaling?", "Vertical scaling makes one machine stronger. Horizontal scaling adds more machines."]
  ]},
  { name: "Caching", icon: "◇", color: "#a8d8ff", cards: [
    ["Why use a cache?", "To reduce latency, avoid repeated computation, and reduce load on databases or external services."],
    ["Where can caching be used?", "In a browser, CDN, API gateway, application memory, Redis, database query cache, or object storage cache."],
    ["What is cache invalidation?", "Removing or updating stale cached data when the source changes. It is one of the hardest parts of caching."],
    ["What is the cache-aside pattern?", "The app checks cache first. On a miss, it reads from the database and then writes the result to cache."],
    ["What is a write-through cache?", "Data is written to the cache and database together. It improves consistency but adds write latency."],
    ["What is a write-back cache?", "Data is written to cache first and flushed to the database later. It is faster but risks data loss if the cache fails."],
    ["What is TTL?", "Time-to-live: cached data automatically expires after a configured period."],
    ["What is a cache stampede?", "Many requests hit the database together after a popular cache key expires."],
    ["How do you prevent a cache stampede?", "Use locking, request coalescing, randomized TTLs, early refresh, or serve stale data while refreshing."]
  ]},
  { name: "API & System Design", icon: "⌘", color: "#ffd166", cards: [
    ["How do you design a URL shortener?", "Generate a unique short code, store the code-to-URL mapping, redirect users, handle collisions, add analytics, and cache hot links."],
    ["How do you design a rate limiter?", "Track requests per user or IP with token bucket, leaky bucket, sliding window, or fixed window. Store counters in Redis for distributed systems."],
    ["How do you design a file upload service?", "Let clients upload directly to object storage with a pre-signed URL. The backend stores metadata, validates type, and processes files asynchronously."],
    ["How do you design a notification system?", "Store notification events, process them with workers, call email/SMS/push providers, retry failures, and track delivery status."],
    ["How do you design a chat system?", "Use WebSockets for real-time messaging, store messages, use queues for delivery, and maintain online status in Redis or similar storage."],
    ["How do you design a news feed?", "Use fan-out-on-write for ordinary users, fan-out-on-read for celebrities, cache feed results, and rank posts by time or relevance."],
    ["How do you design a search service?", "Index documents in Elasticsearch or OpenSearch, support filters and ranking, and update the index asynchronously from database changes."],
    ["How do you design an order system?", "Use transactions for order creation, reserve inventory, process payment, model order states, and use idempotency to avoid duplicates."],
    ["How do you design a payment system?", "Use idempotency keys, secure provider integration, transaction records, retry-safe workflows, and explicit pending, success, failed, and refunded states."],
    ["How do you design a logging system?", "Services emit structured logs; agents collect them into a centralized, indexed store for querying, debugging, and monitoring."]
  ]},
  { name: "Distributed Systems", icon: "⛓", color: "#b9a7ff", cards: [
    ["What is a distributed system?", "A system made of multiple machines or services working together as one system."],
    ["What problems appear in distributed systems?", "Network and partial failures, latency, inconsistent data, duplicate messages, races, clock differences, and harder debugging."],
    ["What is the CAP theorem?", "During a network partition, a distributed system must choose between consistency and availability. Partition tolerance is unavoidable."],
    ["What is eventual consistency?", "Nodes may be temporarily inconsistent, but if updates stop they eventually converge to the same state."],
    ["Strong vs eventual consistency?", "Strong consistency makes every read see the latest write. Eventual consistency permits stale reads for better availability and performance."],
    ["What is a quorum?", "The minimum number of nodes that must agree before a read or write is considered successful."],
    ["What is leader-follower replication?", "One leader handles writes; followers replicate its data and often serve reads."],
    ["What is leader election?", "A process in which nodes agree which node should coordinate the cluster, as in ZooKeeper, etcd, or Raft-based systems."],
    ["What is consensus?", "A way for nodes to agree on the same value or state despite failures. Raft and Paxos are examples."],
    ["What is split brain?", "Two nodes both believe they are leader, potentially causing conflicting writes."],
    ["How do you handle network failures?", "Use timeouts, retries with backoff, circuit breakers, idempotency, fallbacks, and monitoring."],
    ["Why are retries dangerous?", "Retries can amplify traffic and duplicate operations. Use exponential backoff, jitter, and idempotency."],
    ["What is exponential backoff?", "Waiting progressively longer between retries—for example 100 ms, 200 ms, 400 ms, then 800 ms."],
    ["What is jitter?", "Randomness added to retry timing so clients do not all retry simultaneously."],
    ["What is a circuit breaker?", "A pattern that temporarily stops calls to a failing service to prevent wasted resources and cascading failures."],
    ["What is a cascading failure?", "One service failure overloads or breaks other services, spreading failure across the system."]
  ]},
  { name: "Queues & Async", icon: "≋", color: "#ff9f68", cards: [
    ["Why use a message queue?", "To decouple services, smooth traffic spikes, process tasks asynchronously, and improve reliability."],
    ["Kafka vs RabbitMQ?", "Kafka is strong for high-throughput event streaming and replay. RabbitMQ is strong for traditional task queues and routing."],
    ["What is at-most-once delivery?", "A message may be lost, but it will not be processed more than once."],
    ["What is at-least-once delivery?", "A message should not be lost, but may be processed repeatedly. Consumers must be idempotent."],
    ["What is exactly-once delivery?", "The system behaves as if each message is processed once. It is difficult and usually needs transactional support."],
    ["How do you handle duplicate messages?", "Use idempotent consumers, deduplication keys, unique constraints, or processed-message tables."],
    ["What is a dead-letter queue?", "A queue for messages that repeatedly fail so they can be inspected or retried later."],
    ["What is backpressure in message queues?", "Slowing producers or consumers when the system cannot keep up, preventing unbounded queue growth."],
    ["How do you retry failed jobs?", "Track retry count, use exponential backoff and a dead-letter queue, and make the job idempotent."]
  ]},
  { name: "Microservices", icon: "⬡", color: "#8ee3c5", cards: [
    ["What are microservices?", "An architecture that splits a system into small independent services, each responsible for a business capability."],
    ["Microservices vs monolith?", "A monolith is simpler initially. Microservices improve team independence and scalability but add distributed-system complexity."],
    ["When should you not use microservices?", "When the team is small, domain boundaries are unclear, or independent scaling and deployment are not yet needed."],
    ["How do services communicate?", "Synchronously through REST or gRPC, or asynchronously through queues and events."],
    ["What is service discovery?", "A mechanism that lets services dynamically find the network locations of other services."],
    ["What is an API gateway?", "A client entry point that handles routing, authentication, rate limits, logging, and sometimes response aggregation."],
    ["What is a service mesh?", "Infrastructure for service-to-service communication that handles routing, retries, mTLS, and observability."],
    ["How do you split a monolith into microservices?", "Identify domain boundaries, extract one service at a time, use clear APIs, migrate data carefully, and avoid distributed transactions where possible."],
    ["What is the database-per-service pattern?", "Each service owns its database. Other services access its data through APIs or events, not direct queries."],
    ["What is wrong with shared databases in microservices?", "They tightly couple services, make schema changes risky, and blur ownership boundaries."]
  ]},
  { name: "Reliability", icon: "✦", color: "#ffcab1", cards: [
    ["How do you make a backend service reliable?", "Use health checks, timeouts, retries, circuit breakers, rate limits, monitoring, alerts, redundancy, and graceful degradation."],
    ["What is graceful degradation?", "Continuing to provide reduced functionality instead of failing completely."],
    ["What is load shedding?", "Dropping low-priority traffic during overload to protect critical functionality."],
    ["What is the bulkhead pattern?", "Isolating resources so one failure cannot consume everything—for example, separate thread pools for different APIs."],
    ["What is failover?", "Switching to a backup service or database when the primary fails."],
    ["What is high availability?", "Designing a system to remain accessible even when some components fail."],
    ["What is disaster recovery?", "Planning for major failures with backups, restore procedures, and recovery objectives."],
    ["What is RTO?", "Recovery Time Objective: how long the system can be down."],
    ["What is RPO?", "Recovery Point Objective: how much data loss is acceptable."],
    ["How do you avoid a single point of failure?", "Use redundancy, replication, load balancing, and failover; avoid relying on one critical node."]
  ]},
  { name: "Scalability", icon: "↗", color: "#a8d8ff", cards: [
    ["How do you scale a backend system?", "Optimize bottlenecks first, then apply caching, async processing, indexes, read replicas, horizontal scaling, sharding, and load balancing."],
    ["Horizontal vs vertical scaling?", "Vertical scaling increases one machine's resources. Horizontal scaling adds machines."],
    ["What is load balancing?", "Distributing traffic across multiple servers."],
    ["What are common load-balancing algorithms?", "Round-robin, least connections, weighted round-robin, and consistent hashing."],
    ["What is consistent hashing?", "A technique that distributes keys across nodes while minimizing remapping when nodes are added or removed."],
    ["How do you handle hot keys?", "Split the key, add local caching, replicate data, randomize key suffixes, or coalesce requests."],
    ["How do you handle traffic spikes?", "Use rate limiting, autoscaling, queueing, caching, backpressure, load shedding, and async processing."],
    ["How do you reduce latency?", "Cache data, reduce database calls, add indexes, reduce round trips, parallelize independent work, and move heavy tasks async."],
    ["Throughput vs latency?", "Throughput is requests processed per second. Latency is the time one request takes."],
    ["What is tail latency?", "High-percentile latency such as p95 or p99. It captures the experience of slower requests rather than just the average."]
  ]},
  { name: "Concurrency", icon: "⋈", color: "#f0e68c", cards: [
    ["Process vs thread?", "A process has its own memory space. Threads share memory within a process and are lighter, but require synchronization."],
    ["What is a race condition?", "Multiple threads access shared data and the result depends on timing."],
    ["How do you prevent race conditions?", "Use locks, atomic operations, immutable data, message passing, or transactional databases."],
    ["What is deadlock?", "Two or more tasks wait for each other forever."],
    ["How do you prevent deadlock?", "Use consistent lock ordering, timeouts, fewer nested locks, less shared state, or higher-level concurrency primitives."],
    ["What is a thread pool?", "A fixed set of reusable worker threads that controls concurrency and avoids creating unlimited threads."],
    ["What is async I/O?", "A model where the program does not block while waiting for I/O, allowing many operations to progress concurrently."],
    ["When is async useful?", "For I/O-bound work such as network calls, database queries, and file operations."],
    ["When is multiprocessing useful?", "For CPU-bound work that benefits from multiple CPU cores."],
    ["What is a semaphore?", "A concurrency primitive that limits how many tasks can access a resource simultaneously."]
  ]},
  { name: "Deployment & DevOps", icon: "△", color: "#ffb3d1", cards: [
    ["What is CI/CD?", "Continuous Integration automatically tests changes. Continuous Delivery or Deployment automates releasing tested code."],
    ["What is Docker used for?", "Packaging an application and its dependencies into a container so it runs consistently across environments."],
    ["Container vs virtual machine?", "Containers share the host OS kernel and are lighter. VMs include a guest OS and are heavier but more isolated."],
    ["What is Kubernetes?", "A system for deploying, scaling, and managing containerized applications."],
    ["What is a Kubernetes pod?", "The smallest deployable Kubernetes unit, usually containing one application container."],
    ["What is rolling deployment?", "Gradually replacing old instances with new ones without downtime."],
    ["What is blue-green deployment?", "Maintain two environments and switch traffic to the new one after validation."],
    ["What is canary deployment?", "Release to a small percentage of users first, then gradually increase traffic."],
    ["How do you roll back a bad deployment?", "Revert to the previous stable version, shift traffic back, or redeploy the last known-good artifact."],
    ["What are health checks?", "Endpoints used to verify whether a service is alive and ready to receive traffic."]
  ]},
  { name: "Observability", icon: "◎", color: "#b9a7ff", cards: [
    ["What is observability?", "The ability to understand system behavior through logs, metrics, and traces."],
    ["Logs vs metrics vs traces?", "Logs show events, metrics show numerical trends, and traces show a request's flow across services."],
    ["What metrics should a backend service monitor?", "QPS, error rate, latency, CPU, memory, database latency, queue length, and p95/p99 latency."],
    ["What is distributed tracing?", "Tracking one request across services with trace IDs and spans."],
    ["Why is a correlation ID useful?", "It connects logs from different services for the same request."],
    ["What is alert fatigue?", "Too many low-quality alerts cause engineers to ignore them. Alerts should focus on user impact."],
    ["What are SLI, SLO, and SLA?", "SLI is a measured indicator, SLO is an internal reliability target, and SLA is a formal promise to customers."],
    ["What is an error budget?", "The amount of failure allowed while still meeting the SLO. It balances reliability with feature velocity."]
  ]},
  { name: "Security", icon: "⌾", color: "#ff9f68", cards: [
    ["How do you store passwords?", "Never store plaintext. Use salted password hashing such as bcrypt, scrypt, or Argon2."],
    ["Authentication vs authorization?", "Authentication verifies who a user is. Authorization verifies what they may access."],
    ["What is SQL injection?", "An attack where input changes SQL logic. Prevent it with parameterized queries and input validation."],
    ["What is XSS?", "Cross-site scripting runs malicious scripts in a user's browser. Prevent it with escaping, sanitization, and Content Security Policy."],
    ["What is CSRF?", "An attack that tricks a logged-in user into unwanted requests. Prevent it with CSRF tokens, SameSite cookies, and proper auth checks."],
    ["How do you protect sensitive API endpoints?", "Use authentication, authorization, rate limiting, input validation, audit logs, and encryption."],
    ["What is HTTPS used for?", "It encrypts communication between client and server and verifies server identity."],
    ["What is least privilege?", "Give users and services only the permissions they need—and nothing more."]
  ]},
  { name: "Architecture Trade-offs", icon: "⚖", color: "#8ee3c5", cards: [
    ["How do you choose sync vs async communication?", "Use sync when the client needs an immediate result. Use async when work is slow, retryable, or can happen later."],
    ["How do you choose between cache and database?", "The database is the source of truth. Cache accelerates repeated reads but may be stale."],
    ["How do you choose monolith vs microservices?", "Start with a monolith for a small system. Adopt microservices when teams, scale, or domain boundaries justify the complexity."],
    ["How do you choose SQL vs NoSQL?", "Base the choice on data model, query patterns, consistency needs, scalability, and operational complexity."],
    ["How do you handle distributed transactions?", "Avoid them when possible. Use sagas, the outbox pattern, idempotency, and eventual consistency."],
    ["What is the saga pattern?", "A sequence of local transactions with compensating actions if a step fails."],
    ["What is the outbox pattern?", "Save business data and an event in one database transaction, then publish the event asynchronously."],
    ["Why is architecture about trade-offs?", "Improving one property—such as consistency, latency, or scalability—often weakens another."]
  ]},
  { name: "Behavioral + Technical", icon: "✺", color: "#ffd166", cards: [
    ["Tell me about a time you improved system performance.", "Use STAR: situation, bottleneck, action, result. Mention profiling, optimization, caching, batching, or database tuning."],
    ["Tell me about a production bug you fixed.", "Explain impact, investigation, root cause, fix, prevention, and the monitoring added afterward."],
    ["Tell me about a time you learned a technology quickly.", "Explain why it was needed, how you learned it, how you applied it, and the result."],
    ["Tell me about a design decision you made.", "Explain requirements, alternatives, trade-offs, the final choice, and what you would improve."],
    ["How do you work with frontend engineers?", "Define API contracts, agree on schemas, handle errors consistently, and provide documentation or mock APIs."],
    ["How do you work with DevOps or SRE?", "Provide health checks, metrics, logs, resource requirements, deployment configuration, and clear rollback plans."]
  ]},
  { name: "Deep Follow-ups", icon: "?", color: "#cfff47", cards: [
    ["What happens if the cache is down?", "Discuss dependency failure: fall back to the database carefully, use timeouts and circuit breakers, protect the database from overload, and degrade gracefully."],
    ["What happens if two requests update the same record?", "Discuss concurrency and transactions: optimistic or pessimistic locking, atomic operations, constraints, and conflict handling."],
    ["What happens if the message is processed twice?", "Discuss idempotent consumers, deduplication keys, unique constraints, and at-least-once delivery semantics."],
    ["What happens if the database becomes slow?", "Find the bottleneck, use timeouts and load shedding, cache safe reads, degrade noncritical features, and monitor saturation."],
    ["What happens if one service is down?", "Use timeouts, circuit breakers, fallbacks, redundancy, queues, and graceful degradation to contain the failure."],
    ["What happens if traffic suddenly increases 10×?", "Apply rate limits, caching, autoscaling, queues, backpressure, and load shedding while protecting critical paths."],
    ["What happens if deployment fails halfway?", "Stop the rollout, shift traffic or roll back to the last stable artifact, verify health, and investigate before retrying."],
    ["How do you monitor this system?", "Cover logs, metrics, traces, user-impacting SLIs, dashboards, actionable alerts, and correlation IDs."],
    ["How do you secure this API?", "Cover authentication, authorization, validation, rate limiting, encryption, secrets, least privilege, and audit logs."],
    ["What trade-offs did you consider?", "Name the requirements first, then explain how the choice balances latency, consistency, availability, cost, complexity, and operability."],
    ["What is a strong pattern for answering architecture questions?", "Clarify requirements, traffic, latency, consistency, and failure tolerance. Design the simple version, identify bottlenecks, then add caching, queues, scaling, monitoring, and fault tolerance where needed—always explain the trade-offs."]
  ]}
];

const els = {
  topicsView: document.querySelector('#topics-view'), studyView: document.querySelector('#study-view'),
  grid: document.querySelector('#topic-grid'), total: document.querySelector('#question-total'),
  back: document.querySelector('#back-button'), prev: document.querySelector('#prev-button'), next: document.querySelector('#next-button'),
  flashcard: document.querySelector('#flashcard'), question: document.querySelector('#question-text'), answer: document.querySelector('#answer-text'),
  title: document.querySelector('#study-title'), kicker: document.querySelector('#study-kicker'), label: document.querySelector('#progress-label'),
  frontCount: document.querySelector('#front-count'), backCount: document.querySelector('#back-count'), bar: document.querySelector('#progress-bar')
};

let topicIndex = 0;
let cardIndex = 0;
let touchStartX = 0;
let didSwipe = false;

function renderTopics() {
  els.total.textContent = `${topics.reduce((sum, topic) => sum + topic.cards.length, 0)} QUESTIONS`;
  els.grid.innerHTML = topics.map((topic, index) => `
    <button class="topic-card" style="--topic:${topic.color}" data-topic="${index}" type="button">
      <span class="topic-number">${String(index + 1).padStart(2, '0')}</span>
      <span class="topic-icon" aria-hidden="true">${topic.icon}</span>
      <span class="topic-name">${topic.name}</span>
      <span class="topic-count">${topic.cards.length} questions</span>
    </button>`).join('');
}

function openTopic(index) {
  topicIndex = index;
  cardIndex = randomCardIndex();
  els.topicsView.classList.remove('is-active');
  els.studyView.classList.add('is-active');
  document.documentElement.style.setProperty('--accent', topics[index].color);
  renderCard();
  window.scrollTo(0, 0);
}

function showTopics() {
  els.studyView.classList.remove('is-active');
  els.topicsView.classList.add('is-active');
  els.flashcard.classList.remove('is-flipped');
  window.scrollTo(0, 0);
}

function renderCard() {
  const topic = topics[topicIndex];
  const [question, answer] = topic.cards[cardIndex];
  const current = String(cardIndex + 1).padStart(2, '0');
  const count = String(topic.cards.length).padStart(2, '0');
  els.flashcard.classList.remove('is-flipped');
  els.title.textContent = topic.name;
  els.kicker.textContent = `TOPIC ${String(topicIndex + 1).padStart(2, '0')}`;
  els.question.textContent = question;
  els.answer.textContent = answer;
  els.label.textContent = `RANDOM • ${count} IN DECK`;
  els.frontCount.textContent = `RANDOM DRAW • ${count}`;
  els.backCount.textContent = `RANDOM DRAW • ${count}`;
  els.bar.style.width = '100%';
  els.flashcard.setAttribute('aria-label', `Random question: ${question}. Click to reveal answer.`);
}

function randomCardIndex() {
  return Math.floor(Math.random() * topics[topicIndex].cards.length);
}

function move() {
  cardIndex = randomCardIndex();
  renderCard();
}

function flip() {
  els.flashcard.classList.toggle('is-flipped');
  const flipped = els.flashcard.classList.contains('is-flipped');
  els.flashcard.setAttribute('aria-label', flipped ? 'Answer shown. Click to return to the question.' : `Question card. Click to reveal answer.`);
}

els.grid.addEventListener('click', event => {
  const card = event.target.closest('[data-topic]');
  if (card) openTopic(Number(card.dataset.topic));
});
els.back.addEventListener('click', showTopics);
els.prev.addEventListener('click', () => move(-1));
els.next.addEventListener('click', () => move(1));
els.flashcard.addEventListener('click', () => {
  if (didSwipe) { didSwipe = false; return; }
  flip();
});
els.flashcard.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); flip(); }
});
document.addEventListener('keydown', event => {
  if (!els.studyView.classList.contains('is-active') || event.target.matches('button')) return;
  if (event.key === 'ArrowLeft') move(-1);
  if (event.key === 'ArrowRight') move(1);
  if (event.key === 'Escape') showTopics();
});
els.flashcard.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
els.flashcard.addEventListener('touchend', event => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 55) {
    didSwipe = true;
    move(delta > 0 ? -1 : 1);
  }
}, { passive: true });

renderTopics();
