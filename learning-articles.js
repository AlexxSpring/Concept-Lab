(function () {
    const bodies = {
        'binary-search': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Trace binary search while preserving its range invariant, implement it safely, and explain when its logarithmic advantage applies.</p></aside>
    <h2>What is binary search, and why use it?</h2>
    <p>Binary search locates a target in an <b>ordered</b> collection by comparing it with a middle element and discarding the half that cannot contain the target. It solves a problem that appears in lookup tables, indexes, and “first value satisfying a condition” tasks. Its key requirement is order: without sorted data or a monotone predicate, the discarded half may still contain the answer.</p>
    <h2>Prerequisites and the range invariant</h2>
    <p>We use zero-based array indexes and an inclusive interval. At the start of every loop, if the target exists, it must be inside <code>[low, high]</code>. Initially <code>low = 0</code> and <code>high = n − 1</code>. If the middle value is too small, every index at or below it is too small, so set <code>low = mid + 1</code>. Otherwise set <code>high = mid − 1</code>. Each branch strictly shrinks the interval; an empty interval means the target is absent.</p>
    <p>Choose <code>mid = low + (high − low) // 2</code>. This is equivalent to averaging the endpoints but avoids overflowing <code>low + high</code> in fixed-width integer languages.</p>
    <h2>Step-by-step dry run</h2>
    <p>Search for 11 in <code>[1, 3, 5, 7, 9, 11, 13]</code>. Initially low=0, high=6, mid=3 and the value is 7. Since 7 &lt; 11, low becomes 4. Now mid=5 and the value is 11, so return index 5. Only two comparisons were needed.</p>
    <section class="nn-demo" aria-labelledby="bs-demo-title"><h3 id="bs-demo-title">Search the array one comparison at a time</h3>
        <label class="nn-select-label">Target value <select id="bs-target" aria-label="Binary search target"><option>11</option><option>6</option><option>1</option><option>15</option></select></label>
        <div class="nn-button-row"><button id="bs-step" class="nn-demo-button primary" type="button">Compare middle</button><button id="bs-reset" class="nn-demo-button" type="button">Reset search</button></div>
        <div id="bs-array" class="bs-array" aria-label="Sorted array with binary search pointers"></div>
        <p id="bs-state" class="nn-live-result" aria-live="polite">Choose a target and compare the middle value.</p>
        <p class="nn-legend"><span class="bs-low-key">low</span><span class="bs-mid-key">mid</span><span class="bs-high-key">high</span><span class="bs-found-key">found</span></p>
    </section>
    <h2>Implementation and complexity</h2>
    <p>This iterative Java method returns any matching index, or −1. If duplicates exist it does not promise the first match; use a lower-bound search when the first occurrence matters.</p>
    <pre><code class="language-java">static int binarySearch(int[] values, int target) {
    int low = 0;
    int high = values.length - 1;
    while (low &lt;= high) {
        int mid = low + (high - low) / 2;
        if (values[mid] == target) return mid;
        if (values[mid] &lt; target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}</code></pre>
    <p>Each comparison roughly halves the remaining candidates, so the worst-case time is <var>O(log n)</var>; the iterative version uses <var>O(1)</var> extra space. Sorting first costs <var>O(n log n)</var>, so binary search is most useful when the data is already sorted or queried repeatedly.</p>
    <h2>Applications and limits</h2>
    <p>Besides array lookup, binary search works over an answer range when a yes/no predicate is monotone, such as the smallest capacity that can complete a workload. The common mistakes are searching unsorted data, mixing inclusive and half-open boundaries, failing to shrink the interval, and assuming the returned duplicate is the first one.</p>
    <h2>Check your understanding</h2>
    <div class="nn-questions">
        <details><summary>1. Why must the array be sorted?</summary><p>Ordering lets one comparison prove that an entire half cannot contain the target. Without that guarantee, discarding a half is not safe.</p></details>
        <details><summary>2. What does the invariant say about a target that exists?</summary><p>At each loop boundary, every possible matching index remains inside the inclusive interval [low, high].</p></details>
        <details><summary>3. Why does the update use mid + 1 or mid − 1?</summary><p>The middle element has already been compared and ruled out, so keeping it would fail to shrink the interval.</p></details>
        <details><summary>4. Is binary search always faster for a one-time query?</summary><p>No. Sorting an unsorted array can cost more than a linear scan. The advantage is strongest when sorted order already exists or can be reused.</p></details>
        <details><summary>5. What does ordinary binary search return when several values equal the target?</summary><p>Any matching index. To find the first occurrence, continue toward the lower half after a match or implement lower bound.</p></details>
    </div>
    <h2>Practice problems</h2>
    <div class="nn-questions">
        <details><summary>1. Dry run target 2 in [1, 3, 5, 7, 9, 11, 13]. Which indexes are compared?</summary><p>Compare indexes 3 (value 7), 1 (value 3), then 0 (value 1). The interval becomes empty, so return −1.</p></details>
        <details><summary>2. What is the maximum number of comparisons for the shown inclusive algorithm on 1,024 elements?</summary><p>11. Its maximum loop depth is floor(log₂ n) + 1 for n ≥ 1, so floor(log₂ 1,024) + 1 = 10 + 1. A deepest successful path or an absent-target path can reach that depth; O(log n) is the asymptotic bound.</p></details>
        <details><summary>3. Coding exercise: what is the smallest change that makes the method return the first matching index?</summary><p>Store a match in an answer variable, then continue searching left by setting high = mid − 1. Return the stored answer after the loop; initialize it to −1.</p></details>
    </div>
    <h2>Key takeaways</h2><ul><li>Sorted order or a monotone predicate is the condition that makes discarding half correct.</li><li>State and preserve the interval invariant; make every update shrink it.</li><li>Binary search is logarithmic, but sorting and duplicate semantics still matter.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references">
        <li><b>University resource:</b> Princeton, <i>Algorithms, 4th Edition</i>, binary search case study and implementation. <a href="https://algs4.cs.princeton.edu/11model/" target="_blank" rel="noopener noreferrer">Read the Princeton material</a>.</li>
        <li><b>Official Java documentation:</b> <code>Arrays.binarySearch</code> documents the sorted-array precondition, return conventions, and duplicate behavior. <a href="https://docs.oracle.com/en/java/javase/24/docs/api/java.base/java/util/Arrays.html" target="_blank" rel="noopener noreferrer">Read the Java API</a>.</li>
        <li><b>Course notes:</b> MIT OpenCourseWare 6.006, <i>Introduction to Algorithms</i>, lecture notes on algorithm analysis and search. <a href="https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-notes/" target="_blank" rel="noopener noreferrer">Browse the notes and PDFs</a>.</li>
    </ol>
</div>`,

        'processes': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Distinguish a process from a thread, identify shared and private execution state, and separate concurrency from parallelism.</p></aside>
    <h2>Program, process, and thread</h2>
    <p>A program is stored instructions. A <b>process</b> is a running instance with an operating-system-managed virtual address space and resources. A <b>thread</b> is an execution stream scheduled within a process. A process has at least one thread; it may have many.</p>
    <h2>Memory architecture</h2>
    <p>Separate processes normally have isolated virtual address spaces. Threads in one process share that process's address space, including its code and heap, but each thread has its own execution context such as registers and stack. Exact resource-sharing rules vary by operating system and API: some process-level handles are shared or duplicated according to creation flags. Shared memory makes communication convenient, but also creates synchronization hazards.</p>
    <div class="process-memory" role="img" aria-label="Two isolated processes. Process A contains two threads that share code and heap but have separate stacks; Process B has its own address space.">
        <section><h3>Process A · address space</h3><div class="process-shared">Shared code + heap<br><small>visible to A's threads</small></div><div class="process-stacks"><span>Thread A1<br>registers + stack</span><span>Thread A2<br>registers + stack</span></div></section>
        <section><h3>Process B · private address space</h3><div class="process-shared">Its own code + heap</div><div class="process-stacks"><span>Thread B1<br>registers + stack</span></div></section>
    </div>
    <h2>Scheduling: concurrency and parallelism</h2>
    <p>Concurrency means tasks can make progress during overlapping periods, even if one CPU core interleaves them. Parallelism means two or more tasks execute at the same instant on different cores. The operating system schedules runnable threads on available CPUs; a simplified round-robin schedule is shown below. Real schedulers use priorities, fairness, blocking, and many other policies.</p>
    <section class="nn-demo" aria-labelledby="process-demo-title"><h3 id="process-demo-title">A small scheduler model</h3>
        <p>This discrete model gives each runnable task one time unit per turn. It ignores context-switch cost, blocking, priorities, and real-time constraints.</p>
        <label class="nn-select-label">Available CPU cores <select id="proc-cores"><option value="1">1 core: interleaved execution</option><option value="2">2 cores: parallel execution</option></select></label>
        <div class="nn-button-row"><button id="proc-step" class="nn-demo-button primary" type="button">Run one time unit</button><button id="proc-run" class="nn-demo-button" type="button">Run to completion</button><button id="proc-reset" class="nn-demo-button" type="button">Reset</button></div>
        <div id="proc-tasks" class="process-task-grid"></div><div id="proc-timeline" class="process-timeline" aria-label="CPU execution timeline"></div>
        <p id="proc-result" class="nn-live-result" aria-live="polite"></p>
    </section>
    <h2>Race conditions and synchronization</h2>
    <p>If two threads read and update shared state without coordination, their operations can interleave and lose an update. A lock can make a critical section mutually exclusive. Locks also introduce risks such as deadlock and contention, so shared state should be minimized and synchronization designed carefully.</p>
    <pre><code class="language-python">from threading import Lock, Thread

counter = 0
counter_lock = Lock()

def add_many_times():
    global counter
    for _ in range(10_000):
        with counter_lock:
            counter += 1

workers = [Thread(target=add_many_times) for _ in range(2)]
for worker in workers:
    worker.start()
for worker in workers:
    worker.join()
print(counter)  # 20000</code></pre>
    <p>The lock protects the read-modify-write operation. Do not rely on a particular interpreter's global interpreter lock to make compound operations safe; synchronization requirements depend on the language runtime and operation.</p>
    <h2>When to use processes or threads</h2><p>Processes provide stronger isolation and are useful for independent programs or fault containment, but communication usually requires explicit mechanisms such as pipes, sockets, or shared memory. Threads are useful for overlapping I/O and shared-memory work, but require coordination. CPU-bound speedups depend on runtime, workload, and hardware; adding threads does not guarantee parallel execution.</p>
    <h2>Check your understanding</h2><div class="nn-questions">
        <details><summary>1. Which memory do threads in one process normally share?</summary><p>They share the process address space, including its code and shared data/heap, while each has its own execution context and stack.</p></details>
        <details><summary>2. Does one CPU core provide parallel execution for two threads?</summary><p>No. It can provide concurrency by interleaving their execution. Parallel execution requires simultaneous work on multiple execution resources such as CPU cores.</p></details>
        <details><summary>3. Why are process address spaces useful?</summary><p>They isolate ordinary memory accesses between processes, limiting accidental interference and supporting protection. Explicit IPC or shared-memory mappings can still allow communication.</p></details>
        <details><summary>4. What makes a data race possible?</summary><p>Multiple execution streams access shared state concurrently and at least one modifies it without adequate synchronization or an atomic protocol.</p></details>
        <details><summary>5. Does a lock make every multithreaded program correct?</summary><p>No. A lock can protect a particular invariant, but deadlocks, incorrect lock scope, races elsewhere, and performance contention can remain.</p></details>
    </div>
    <h2>Practice problems</h2><div class="nn-questions">
        <details><summary>1. Two tasks each need 4 time units. In the simulator, how many total CPU time units do they need on one core and two cores?</summary><p>One core needs 8 total time units because it can execute one task unit at a time. Two cores can finish both after 4 wall-clock time units in this idealized model, while total CPU work remains 8 core-time units.</p></details>
        <details><summary>2. A counter is incremented 8,000 times by each of 3 threads under a lock. What value should it reach?</summary><p>24,000, assuming every increment runs and no other code changes the counter. The lock serializes each increment so none are lost.</p></details>
        <details><summary>3. Scenario: two tasks share a list and one appends while another reads length then updates an index. What should the design do?</summary><p>Define the shared-state invariant and protect the compound read/update with a lock or redesign around message passing/immutable snapshots. Protecting only individual operations may not preserve the multi-operation invariant.</p></details>
    </div>
    <h2>Key takeaways</h2><ul><li>A process owns an address-space/resource boundary; threads are scheduled execution streams inside it.</li><li>Threads share process memory but keep separate stacks and execution context.</li><li>Concurrency is interleaved progress; parallelism is simultaneous execution. Shared state needs synchronization.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references">
        <li><b>University textbook:</b> Remzi and Andrea Arpaci-Dusseau, <i>Operating Systems: Three Easy Pieces</i>, chapters on processes, address spaces, and concurrency/threads. The authors provide the chapters openly online. <a href="https://pages.cs.wisc.edu/~remzi/OSTEP/" target="_blank" rel="noopener noreferrer">Open the official book site</a> · <a href="https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf" target="_blank" rel="noopener noreferrer">Process chapter PDF</a> · <a href="https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf" target="_blank" rel="noopener noreferrer">Threads chapter PDF</a>.</li>
        <li><b>Official operating-system documentation:</b> Microsoft Learn, <i>About Processes and Threads</i>, including virtual address space and per-thread context. <a href="https://learn.microsoft.com/en-us/windows/win32/procthread/about-processes-and-threads" target="_blank" rel="noopener noreferrer">Read the documentation</a>.</li>
        <li><b>POSIX/Linux reference:</b> Linux man-pages, <code>pthreads(7)</code>, details shared and per-thread attributes on Linux. <a href="https://man7.org/linux/man-pages/man7/pthreads.7.html" target="_blank" rel="noopener noreferrer">Read the man page</a>.</li>
    </ol>
</div>`,

        'normalization': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Read functional dependencies, identify update anomalies and partial/transitive dependencies, and follow a lossless decomposition into 3NF tables.</p></aside>
    <h2>Why normalize relational data?</h2>
    <p>Normalization organizes relations so each fact is stored in an appropriate place. Repeating the same fact across many rows creates update anomalies: one copy may change while another does not. It can also prevent inserting a fact before a related event exists or make deleting one fact accidentally erase another.</p>
    <h2>Prerequisites: keys and functional dependencies</h2>
    <p>A candidate key is a minimal set of attributes that uniquely identifies a row. A functional dependency <var>X → Y</var> means that in every valid instance, rows agreeing on <var>X</var> must agree on <var>Y</var>. It does not mean that X causes Y. The dependencies come from the rules of the domain, not from a small sample that happens to have no counterexample.</p>
    <p>Consider one course term where a student takes a course at most once. In <code>Enrollment(student_id, course_id, student_name, course_name, instructor_id, instructor_name, grade)</code>, assume these rules:</p>
    <ul><li><code>student_id → student_name</code></li><li><code>course_id → course_name, instructor_id</code></li><li><code>instructor_id → instructor_name</code></li><li><code>(student_id, course_id) → grade</code></li></ul>
    <p>Under these assumptions, (student_id, course_id) is the key for enrollment rows. A changed course title or instructor name repeated across many rows can disagree unless every duplicate is updated.</p>
    <h2>1NF, 2NF, and 3NF</h2>
    <p><b>1NF</b> treats each attribute as a value from its defined domain and avoids repeating groups or nested lists in a cell. “Atomic” is domain-relative; it is not a universal ban on structured data types.</p>
    <p><b>2NF</b> requires 1NF and no non-prime attribute to depend on only a proper subset of any candidate key. With a composite key (student_id, course_id), student_name depends only on student_id and course_name/instructor_id only on course_id. Those partial dependencies belong in Student and Course relations; grade remains in Enrollment because it depends on the whole key.</p>
    <p><b>3NF</b> requires for every nontrivial dependency X → A that X is a superkey or A is a prime attribute. In Course(course_id, course_name, instructor_id, instructor_name), instructor_name depends on instructor_id, a non-key attribute. Split Instructor(instructor_id, instructor_name) from Course to remove that transitive dependency.</p>
    <section class="nn-demo" aria-labelledby="norm-demo-title"><h3 id="norm-demo-title">Decompose the enrollment relation</h3>
        <p>The sample data has a fixed term and follows the dependencies stated above. Select a decomposition stage to see where each fact belongs.</p>
        <div class="nn-button-row"><button class="nn-demo-button" type="button" data-normal-form="raw" aria-pressed="true">Original relation</button><button class="nn-demo-button" type="button" data-normal-form="2nf" aria-pressed="false">Decompose partial dependencies</button><button class="nn-demo-button" type="button" data-normal-form="3nf" aria-pressed="false">Split instructor fact</button></div>
        <div id="norm-tables" class="normalization-tables" aria-live="polite"></div>
        <p id="norm-result" class="nn-live-result" aria-live="polite">Repeated student, course, and instructor facts appear in the original rows.</p>
    </section>
    <h2>Worked decomposition and SQL</h2>
    <p>First move student facts to Student, course facts to Course, and the course enrollment plus grade to Enrollment. Then move instructor_name to Instructor. The resulting joins recover the original facts because each referenced ID identifies one row. Keys and foreign keys make those assumptions explicit.</p>
    <pre><code class="language-sql">CREATE TABLE Student (
    student_id INTEGER PRIMARY KEY,
    student_name TEXT NOT NULL
);
CREATE TABLE Instructor (
    instructor_id INTEGER PRIMARY KEY,
    instructor_name TEXT NOT NULL
);
CREATE TABLE Course (
    course_id TEXT PRIMARY KEY,
    course_name TEXT NOT NULL,
    instructor_id INTEGER NOT NULL REFERENCES Instructor(instructor_id)
);
CREATE TABLE Enrollment (
    student_id INTEGER REFERENCES Student(student_id),
    course_id TEXT REFERENCES Course(course_id),
    grade TEXT NOT NULL,
    PRIMARY KEY (student_id, course_id)
);

SELECT s.student_name, c.course_name, i.instructor_name, e.grade
FROM Enrollment AS e
JOIN Student AS s USING (student_id)
JOIN Course AS c USING (course_id)
JOIN Instructor AS i USING (instructor_id);</code></pre>
    <p>Normalization does not decide the correct entities or dependencies for you; domain knowledge is essential. Decomposition should be lossless, and dependency preservation is desirable. More tables mean more joins; deliberate denormalization can be appropriate for performance after correctness and workload are understood.</p>
    <h2>Applications and limitations</h2><p>Normalization matters in transactional systems where facts are inserted, updated, and deleted over time. It reduces duplication and makes integrity rules clearer, but it cannot rescue incorrect functional-dependency assumptions. A sample dataset alone cannot prove a dependency, and higher normal forms may not be the only consideration in analytic or read-heavy designs.</p>
    <h2>Check your understanding</h2><div class="nn-questions">
        <details><summary>1. What does student_id → student_name state?</summary><p>For every valid row, any two rows with the same student_id must have the same student_name. It is a domain rule, not a causal relationship.</p></details>
        <details><summary>2. Why is student_name a partial dependency in the example?</summary><p>The candidate key is the pair (student_id, course_id), but student_name depends on student_id alone, a proper subset of that composite key.</p></details>
        <details><summary>3. Which dependency is transitive through instructor_id?</summary><p>course_id determines instructor_id, and instructor_id determines instructor_name. Therefore instructor_name is transitively determined by course_id in the combined relation.</p></details>
        <details><summary>4. Does 3NF always imply BCNF?</summary><p>No. BCNF is stricter: for each nontrivial dependency X → Y, X must be a superkey. 3NF also allows the dependent attribute to be prime.</p></details>
        <details><summary>5. Can normalization be applied correctly without knowing the domain?</summary><p>No. Functional dependencies and candidate keys express domain rules. If those assumptions are wrong or incomplete, the decomposition can encode the wrong facts.</p></details>
    </div>
    <h2>Practice problems</h2><div class="nn-questions">
        <details><summary>1. Relation R(A, B, C) has key (A, B), with A → C. Which normal-form issue is visible?</summary><p>C depends on only A, a proper subset of the composite key. If C is non-prime, this is a partial dependency and violates 2NF.</p></details>
        <details><summary>2. If course_id determines instructor_id and instructor_id determines instructor_name, what does course_id determine by transitivity?</summary><p>It determines instructor_name as well. Keeping the instructor name on every course enrollment row repeats that fact.</p></details>
        <details><summary>3. Scenario: one instructor name changes. Why is the 3NF design safer?</summary><p>Update the instructor's name once in Instructor. In the denormalized relation, every row for courses taught by that instructor would need a consistent update.</p></details>
    </div>
    <h2>Key takeaways</h2><ul><li>Functional dependencies and candidate keys express the domain rules behind normalization.</li><li>2NF removes partial dependencies on part of a composite key; 3NF addresses non-key determinants and transitive dependencies.</li><li>Use keys and foreign keys to enforce the decomposed design, and verify that joins preserve the intended facts.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references">
        <li><b>University textbook:</b> Aalto OpenCS, <i>Normalization: From Anomalies to Normal Forms</i>, with functional dependencies and 1NF/2NF/3NF/BCNF examples. <a href="https://opencs.aalto.fi/en/courses/databases/part-8/4-normalization" target="_blank" rel="noopener noreferrer">Read the chapter</a>.</li>
        <li><b>University lecture:</b> MIT OpenCourseWare 6.830, <i>Database Systems</i>, lecture on functional dependencies and normalization. <a href="https://ocw.mit.edu/courses/6-830-database-systems-fall-2010/a9c47ed7d80c1bfc51d0baf7ac545398_MIT6_830F10_lec03.pdf" target="_blank" rel="noopener noreferrer">Open the lecture PDF</a>.</li>
        <li><b>Official documentation:</b> PostgreSQL, <i>Constraints</i>, including primary-key and foreign-key behavior used in the example schema. <a href="https://www.postgresql.org/docs/current/ddl-constraints.html" target="_blank" rel="noopener noreferrer">Read the documentation</a>.</li>
    </ol>
</div>`,

        'rest': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Read an HTTP exchange, choose an appropriate method and status, and handle JSON and errors from a browser client.</p></aside>
    <h2>What is an API, and what does REST add?</h2>
    <p>An application programming interface (API) is a contract that lets one component request work or data from another. An HTTP API uses HTTP messages. REST is an architectural style for networked systems; it is not simply “JSON over HTTP” or a synonym for CRUD. Its constraints are client-server separation, stateless interactions, cacheability, a uniform interface, and a layered system; code-on-demand is optional. Many APIs are REST-inspired without satisfying every REST constraint.</p>
    <h2>Prerequisites: request and response</h2>
    <p>A request has a method, target URI, headers, and sometimes a body. A response has a status code, headers, and sometimes a body. A resource is identified by a URI; JSON is one possible representation. The client and server agree on the contract, including data shapes, error responses, and authentication behavior where relevant.</p>
    <ul><li><b>GET</b> retrieves a representation and is defined as safe and idempotent.</li><li><b>POST</b> asks the target resource to process a representation, often creating something; it is not generally idempotent.</li><li><b>PUT</b> replaces or creates the state at a known target URI and is idempotent by definition.</li><li><b>PATCH</b> applies a partial modification; whether repeating it is idempotent depends on the operation.</li><li><b>DELETE</b> requests removal and is defined as idempotent, even if later responses differ.</li></ul>
    <p>Safe means the client does not request a state change. Idempotent means repeating the same request has the same intended effect as applying it once; it does not promise byte-for-byte identical responses.</p>
    <h2>Follow one exchange</h2>
    <p>The browser sends a method and resource URI. The server validates the request, performs the operation, and returns a status and representation. The UI must check the status before treating a response as success. The local exercise below is a mock server inside this page: it demonstrates the exchange and makes no network request.</p>
    <section class="nn-demo" aria-labelledby="rest-demo-title"><h3 id="rest-demo-title">Request/response workbench</h3>
        <p><b>Local simulation:</b> the examples below are handled in this page; they do not call a real API.</p>
        <div class="nn-control-grid rest-controls"><label>Method <select id="rest-method"><option>GET</option><option>POST</option></select></label><label>Resource <select id="rest-resource"><option value="/articles">/articles</option><option value="/articles/1">/articles/1</option><option value="/articles/404">/articles/404</option></select></label></div>
        <label class="rest-payload-label">POST body title <input id="rest-title" type="text" value="A useful new article" maxlength="80"></label>
        <div class="nn-button-row"><button id="rest-send" class="nn-demo-button primary" type="button">Send simulated request</button><button id="rest-reset" class="nn-demo-button" type="button">Reset response</button></div>
        <div class="rest-exchange"><section><h4>Request</h4><pre id="rest-request"><code></code></pre></section><section><h4>Response</h4><pre id="rest-response"><code></code></pre></section></div>
        <p id="rest-status" class="nn-live-result" aria-live="polite">Choose a request and send it to the local simulation.</p>
    </section>
    <h2>Validation, errors, and status codes</h2>
    <p>Common statuses include 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 405 Method Not Allowed, and 500 Internal Server Error. Status is part of the contract: clients should not assume every response is a successful JSON body. A production API should validate input, return consistent error details, and avoid exposing secrets or internal stack traces.</p>
    <h2>Practical server and browser code</h2>
    <pre><code class="language-python">from fastapi import FastAPI, HTTPException, Response
from pydantic import BaseModel, Field

app = FastAPI()
articles = {1: {"id": 1, "title": "REST basics"}}

class ArticleInput(BaseModel):
    title: str = Field(min_length=1, max_length=80)

@app.get("/articles/{article_id}")
def get_article(article_id: int):
    if article_id not in articles:
        raise HTTPException(status_code=404, detail="Article not found")
    return articles[article_id]

@app.post("/articles", status_code=201)
def create_article(item: ArticleInput, response: Response):
    article_id = max(articles, default=0) + 1
    articles[article_id] = {"id": article_id, "title": item.title}
    response.headers["Location"] = f"/articles/{article_id}"
    return articles[article_id]</code></pre>
    <pre><code class="language-javascript">async function loadArticle(id) {
    const response = await fetch("/articles/" + id);
    const payload = await response.json();
    if (!response.ok) {
        throw new Error(payload.detail || "Request failed: " + response.status);
    }
    return payload;
}</code></pre>
    <p>The server snippet is an in-memory teaching example; its data disappears when the process restarts and it omits production concerns such as persistence, authorization, and concurrency. The browser example handles a JSON error body; real APIs may return an empty or non-JSON body, so robust clients should account for the documented response format.</p>
    <h2>Applications and common misconceptions</h2><p>HTTP APIs connect browser interfaces to services, mobile apps to servers, and services to one another. A route is not automatically RESTful because it uses nouns, and REST does not require JSON. CORS is a browser security policy for cross-origin access, not a REST feature. GET requests should not be used to perform state-changing actions.</p>
    <h2>Check your understanding</h2><div class="nn-questions">
        <details><summary>1. What are the main parts of an HTTP request?</summary><p>Method, target URI, headers, and an optional content body. The response has a status, headers, and an optional representation body.</p></details>
        <details><summary>2. What is the difference between safe and idempotent?</summary><p>Safe describes intended read-only semantics. Idempotent means repeating the same request has the same intended effect as one request. An operation can be idempotent but not safe, such as DELETE.</p></details>
        <details><summary>3. Does every REST-style API have to use JSON?</summary><p>No. REST concerns architectural constraints and representations can use different media types. JSON is common, not mandatory.</p></details>
        <details><summary>4. Why should a client inspect response.ok or the status?</summary><p>fetch resolves for HTTP error statuses such as 404; it rejects mainly for network-level failures. The status tells the client whether the HTTP operation succeeded.</p></details>
        <details><summary>5. Is CORS an authentication mechanism?</summary><p>No. CORS controls which browser origins can read cross-origin responses. It does not prove user identity or replace server-side authorization.</p></details>
    </div>
    <h2>Practice problems</h2><div class="nn-questions">
        <details><summary>1. A client creates a resource successfully. Which status is conventional and what should the response identify?</summary><p>201 Created is conventional. The response should describe the created resource and commonly include its URI, often in a Location header.</p></details>
        <details><summary>2. If a client repeats the same PUT replacement request, what does idempotence require?</summary><p>The intended resource state after repeated identical requests must equal the state after one request. The server may still produce different response metadata or status on later calls.</p></details>
        <details><summary>3. Coding exercise: how should the browser example surface a 404 response?</summary><p>Check <code>response.ok</code> (or the status), read the documented error representation when present, then reject or return a typed error rather than treating it as an article.</p></details>
    </div>
    <h2>Key takeaways</h2><ul><li>HTTP methods and status codes have defined semantics; use them consistently.</li><li>Clients and servers need a clear representation and error contract.</li><li>REST is an architectural style, and JSON/CORS are separate concerns.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references">
        <li><b>HTTP standard:</b> IETF RFC 9110, <i>HTTP Semantics</i> (2022), defines method and status-code semantics. <a href="https://www.rfc-editor.org/rfc/rfc9110.html" target="_blank" rel="noopener noreferrer">Read the RFC</a> · <a href="https://www.rfc-editor.org/rfc/rfc9110.pdf" target="_blank" rel="noopener noreferrer">Official PDF</a>.</li>
        <li><b>Original architectural research:</b> Roy T. Fielding, <i>Architectural Styles and the Design of Network-based Software Architectures</i> (PhD dissertation, University of California, Irvine, 2000), Chapter 5 introduces REST. <a href="https://ics.uci.edu/~fielding/pubs/dissertation/fielding_dissertation.pdf" target="_blank" rel="noopener noreferrer">Author's university-hosted open PDF</a>.</li>
        <li><b>Official documentation:</b> FastAPI, <i>First Steps</i> and request-body documentation. <a href="https://fastapi.tiangolo.com/tutorial/first-steps/" target="_blank" rel="noopener noreferrer">Read the tutorial</a>.</li>
        <li><b>Web platform documentation:</b> MDN, <i>Using the Fetch API</i>, including response status handling. <a href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li>
    </ol>
</div>`,
        'lstm': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Explain the LSTM cell and hidden state, calculate one timestep, and describe what gating helps with—and what it does not guarantee.</p></aside>
    <h2>Why recurrent memory?</h2>
    <p>Sequences have order: a word depends on previous words, and a sensor reading can depend on earlier measurements. A recurrent network carries a state from one timestep to the next. In a basic RNN, repeatedly multiplying through recurrent weights and activation derivatives can make gradients shrink or grow over long paths, making some long-range dependencies difficult to learn.</p>
    <p>Long short-term memory (LSTM) adds a cell state and gates that control information flow. It is still a learned recurrent model, not a literal memory tape and not a guarantee that every long dependency will be retained.</p>
    <h2>Architecture and notation</h2>
    <p>At time <var>t</var>, the unit receives input vector <var>x</var><sub>t</sub>, previous hidden vector <var>h</var><sub>t−1</sub>, and previous cell vector <var>c</var><sub>t−1</sub>. Affine transforms of the input and previous hidden state produce three sigmoid gates and a candidate update:</p>
    <p class="nn-equation">i<sub>t</sub>=σ(A<sub>i</sub>x<sub>t</sub>+B<sub>i</sub>h<sub>t−1</sub>+b<sub>i</sub>); &nbsp; f<sub>t</sub>=σ(A<sub>f</sub>x<sub>t</sub>+B<sub>f</sub>h<sub>t−1</sub>+b<sub>f</sub>)</p>
    <p class="nn-equation">g<sub>t</sub>=tanh(A<sub>g</sub>x<sub>t</sub>+B<sub>g</sub>h<sub>t−1</sub>+b<sub>g</sub>); &nbsp; o<sub>t</sub>=σ(A<sub>o</sub>x<sub>t</sub>+B<sub>o</sub>h<sub>t−1</sub>+b<sub>o</sub>)</p>
    <p class="nn-equation">c<sub>t</sub>=f<sub>t</sub>⊙c<sub>t−1</sub>+i<sub>t</sub>⊙g<sub>t</sub>; &nbsp; h<sub>t</sub>=o<sub>t</sub>⊙tanh(c<sub>t</sub>)</p>
    <p><var>σ</var> is sigmoid; <var>⊙</var> is element-wise multiplication. The forget gate scales retained cell state, the input gate scales new candidate content, and the output gate controls what part of the cell is exposed as hidden state. Gate values lie in [0,1]; candidate and cell values can be negative.</p>
    <section class="nn-demo" aria-labelledby="lstm-demo-title"><h3 id="lstm-demo-title">Apply LSTM gates, one timestep at a time</h3>
        <p>This scalar simulator treats gate outputs as already computed. A real LSTM learns them from x<sub>t</sub> and h<sub>t−1</sub>; this makes the cell-state arithmetic visible.</p>
        <div class="nn-control-grid lstm-controls">
            <label>Forget gate f <output id="lstm-f-value">0.8</output><input id="lstm-f" type="range" min="0" max="1" step="0.05" value="0.8"></label>
            <label>Input gate i <output id="lstm-i-value">0.4</output><input id="lstm-i" type="range" min="0" max="1" step="0.05" value="0.4"></label>
            <label>Candidate g <output id="lstm-g-value">0.5</output><input id="lstm-g" type="range" min="-1" max="1" step="0.05" value="0.5"></label>
            <label>Output gate o <output id="lstm-o-value">0.7</output><input id="lstm-o" type="range" min="0" max="1" step="0.05" value="0.7"></label>
        </div>
        <div class="nn-button-row"><button id="lstm-step" class="nn-demo-button primary" type="button">Process timestep</button><button id="lstm-reset" class="nn-demo-button" type="button">Reset sequence</button></div>
        <p id="lstm-result" class="nn-live-result" aria-live="polite">Start with c₀ = 0. Adjust the gates, then process a timestep.</p>
    </section>
    <h2>Numerical cell update</h2><div class="worked-example"><p><strong>Given.</strong> Previous cell state <var>c</var><sub>t−1</sub> = 0.6; forget, input, candidate, and output values are <var>f</var><sub>t</sub> = 0.8, <var>i</var><sub>t</sub> = 0.4, <var>g</var><sub>t</sub> = 0.5, and <var>o</var><sub>t</sub> = 0.7.</p><p><strong>Update the cell state.</strong></p><p class="nn-equation"><var>c</var><sub>t</sub> = f<sub>t</sub>c<sub>t−1</sub> + i<sub>t</sub>g<sub>t</sub> = 0.8(0.6) + 0.4(0.5) = 0.68</p><p><strong>Compute the exposed hidden state.</strong></p><p class="nn-equation">tanh(0.68) ≈ 0.591<br><var>h</var><sub>t</sub> = o<sub>t</sub>tanh(c<sub>t</sub>) ≈ 0.7(0.591) = 0.414</p><p><strong>Interpretation.</strong> The next timestep receives both <var>c</var><sub>t</sub> and <var>h</var><sub>t</sub>; they carry related but distinct state.</p></div>
    <h2>Training and sequence processing</h2><p>The same weights are reused at each timestep. Training typically unfolds the recurrence over a sequence and uses backpropagation through time. The additive cell update provides a path whose derivative includes the forget gate; when that gate stays near one, information and gradients can pass more easily. Gates themselves are learned and can still saturate, so vanishing/exploding gradients and generalization concerns are not eliminated.</p>
    <pre><code class="language-python"># PyTorch: batch_first means input shape is (batch, time, features)
import torch

lstm = torch.nn.LSTM(input_size=3, hidden_size=4, batch_first=True)
x = torch.randn(2, 5, 3)  # 2 sequences, 5 steps, 3 features
outputs, (h_last, c_last) = lstm(x)
print(outputs.shape)  # torch.Size([2, 5, 4])
print(h_last.shape, c_last.shape)  # each: [1, 2, 4]</code></pre>
    <p>The hidden size is four; the output gives the hidden vector at every timestep. The returned pair contains final hidden and cell states. Multiple layers or bidirectionality change those shapes as documented by the library.</p>
    <h2>Cost and parameter count</h2><p>For a single-layer, unidirectional LSTM with input width d and hidden width h, each timestep performs four input and recurrent affine transforms, so a sequence of length T costs O(T(dh + h²)) operations. It has 4h(d + h + 2) parameters in frameworks with separate input and recurrent bias vectors (such as PyTorch); a single combined bias per gate gives 4h(d + h + 1). Inference carries O(h) state per sequence. Backpropagation through time typically stores O(Th) activations per sequence, in addition to parameters and inputs.</p>
    <h2>Applications, variants, and limitations</h2><p>LSTMs have been used for language, speech, time series, and sequence labeling. A gated recurrent unit (GRU) is a related architecture that combines some gate roles and has no separate cell state. Neither is automatically best: attention-based and convolutional sequence models can be more suitable, and recurrent computation is sequential across time, which can limit parallelism. Architecture choice depends on data, task, and compute.</p>
    <h2>Check your understanding</h2><div class="nn-questions">
        <details><summary>1. What is the difference between c_t and h_t?</summary><p>c_t is the internal cell state updated through forget and input gates. h_t is the exposed hidden state computed from tanh(c_t) and the output gate; it is also passed to the next timestep.</p></details>
        <details><summary>2. What does the forget gate multiply?</summary><p>It scales each element of the previous cell state, controlling how much of that component is retained.</p></details>
        <details><summary>3. Why does the input gate not write the candidate directly?</summary><p>It scales candidate content element by element, so the cell can admit more or less of each component.</p></details>
        <details><summary>4. Does an LSTM guarantee that gradients never vanish?</summary><p>No. The cell path can make gradient flow easier, especially when forget gates remain open, but learned gates and other derivatives can still shrink or grow.</p></details>
        <details><summary>5. Are the gates hand-coded decisions?</summary><p>No. The gates are usually outputs of learned affine transforms followed by sigmoid functions; their parameters are trained with the model.</p></details>
    </div>
    <h2>Practice problems</h2><div class="nn-questions">
        <details><summary>1. With c_prev=0.6, f=0.8, i=0.4, and g=0.5, find the new cell state.</summary><p>c = 0.8×0.6 + 0.4×0.5 = 0.48 + 0.20 = 0.68.</p></details>
        <details><summary>2. If c=0 and the output gate is 0.25, what is h?</summary><p>h = 0.25×tanh(0) = 0.</p></details>
        <details><summary>3. Coding exercise: for input_size=3, hidden_size=4, batch_size=2, sequence_length=5, what is the unidirectional one-layer batch-first output shape?</summary><p>(2, 5, 4): batch, sequence, hidden features. The input shape is (2, 5, 3).</p></details>
    </div>
    <h2>Key takeaways</h2><ul><li>LSTMs carry a cell state and use gates to control retention, writing, and exposure.</li><li>Gate equations are learned; the scalar demo exposes their effect rather than learning them.</li><li>LSTMs help with some sequence-learning difficulties but do not guarantee long memory or eliminate training problems.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references">
        <li><b>Official documentation:</b> PyTorch <code>torch.nn.LSTM</code> documents the gate equations and tensor shapes. <a href="https://docs.pytorch.org/docs/stable/generated/torch.nn.LSTM.html" target="_blank" rel="noopener noreferrer">Read the API reference</a>.</li>
        <li><b>Peer-reviewed original research:</b> Sepp Hochreiter and Jürgen Schmidhuber, “Long Short-Term Memory,” <i>Neural Computation</i> 9(8), 1735–1780 (1997), DOI <a href="https://doi.org/10.1162/neco.1997.9.8.1735" target="_blank" rel="noopener noreferrer">10.1162/neco.1997.9.8.1735</a>. It introduced the LSTM architecture to address difficult long-lag learning in recurrent networks. <a href="https://people.idsia.ch/~juergen/lstm1997-2024head.pdf" target="_blank" rel="noopener noreferrer">Author-hosted paper PDF</a>.</li>
        <li><b>University resource:</b> Stanford CS224n sequence models lecture materials offer further context on recurrent networks and sequence learning. <a href="https://web.stanford.edu/class/cs224n/" target="_blank" rel="noopener noreferrer">Browse the course materials</a>.</li>
    </ol>
</div>`,

        'closures': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Explain lexical scope, show which binding a closure retains, and use closures safely for private state and callbacks.</p></aside>
    <h2>What is a closure?</h2>
    <p>A closure is a function together with access to the lexical environment where it was created. “Lexical” means scope is determined by the function's position in source code, not by who calls it. A returned function can therefore keep using an outer binding after the outer call has returned.</p>
    <p>Closures are useful when behavior needs its own state: counters, event callbacks, factories, and small private APIs. They are part of ordinary JavaScript function semantics, not a special kind of function object that must be declared with a keyword.</p>
    <h2>Trace a counter closure</h2>
    <pre><code class="language-javascript">function makeCounter(start = 0) {
    let count = start;
    return function next() {
        count += 1;
        return count;
    };
}

const next = makeCounter(4);
console.log(next()); // 5
console.log(next()); // 6</code></pre>
    <p>Calling <code>makeCounter</code> creates one <code>count</code> binding and returns <code>next</code>. The function keeps access to that binding; its calls update the same value. Calling <code>makeCounter</code> again creates a different binding, so two counters do not share state.</p>
    <section class="nn-demo" aria-labelledby="closure-demo-title"><h3 id="closure-demo-title">Create independent closures</h3>
        <p>Each button below calls a different returned function. The visible environment box represents the binding that function keeps access to.</p>
        <div class="nn-button-row"><button id="closure-create" class="nn-demo-button primary" type="button">Create counter</button><button id="closure-clear" class="nn-demo-button" type="button">Clear examples</button></div>
        <div id="closure-counters" class="closure-counters" aria-live="polite"></div>
    </section>
    <h2>Bindings, not frozen snapshots</h2>
    <p>A closure captures access to a binding. If that binding changes, later calls observe the change. Closures also capture objects by reference, so mutating a captured object is visible through the closure. This is why saying a closure “copies the value” is misleading.</p>
    <pre><code class="language-javascript">function makePair() {
    let value = 1;
    return {
        read: () =&gt; value,
        increment: () =&gt; { value += 1; }
    };
}

const pair = makePair();
pair.increment();
console.log(pair.read()); // 2</code></pre>
    <h2>Loop callbacks and block scope</h2>
    <p>A <code>let</code> declaration in a <code>for</code> loop creates a fresh per-iteration binding, so callbacks can retain their own value. A <code>var</code> declaration is function-scoped; callbacks from a loop may all observe the same final binding. Prefer <code>let</code>, <code>const</code>, or <code>for...of</code> in modern code.</p>
    <pre><code class="language-javascript">const callbacks = [];
for (let i = 0; i &lt; 3; i += 1) {
    callbacks.push(() =&gt; i);
}
console.log(callbacks.map(callback =&gt; callback())); // [0, 1, 2]</code></pre>
    <h2>Applications and limitations</h2>
    <p>Closures can encapsulate a small piece of mutable state without exposing the binding directly. They also power event handlers and function factories. They do not automatically provide thread safety or deep immutability. A long-lived closure can keep referenced objects reachable, so avoid retaining large data accidentally. For several related operations or complex state, a class or explicit object may be clearer.</p>
    <h2>Check your understanding</h2><div class="nn-questions">
        <details><summary>1. Is a closure's scope determined by where it is called?</summary><p>No. It is determined by where the function is defined. Caller scope does not become a closure environment.</p></details>
        <details><summary>2. What does the returned counter retain?</summary><p>Access to the particular count binding created by that call to makeCounter. The outer function's call frame can finish while the binding remains reachable through the returned function.</p></details>
        <details><summary>3. Do two calls to makeCounter share their local count?</summary><p>No. Each call creates a fresh lexical environment and its own count binding.</p></details>
        <details><summary>4. Why can closures created in a var loop surprise you?</summary><p>They can all refer to the same function-scoped variable, whose final value is seen when callbacks later run. A let loop binding avoids that shared binding pattern.</p></details>
        <details><summary>5. Does a closure make its captured object immutable?</summary><p>No. It preserves access to the object reference. The closure or other code can still mutate the object.</p></details>
    </div>
    <h2>Practice problems</h2><div class="nn-questions">
        <details><summary>1. Predict the output: const f = makeCounter(2); console.log(f(), f()).</summary><p>The output is 3, 4. Arguments are evaluated left to right, and both calls update the same retained binding.</p></details>
        <details><summary>2. If two counters are created with makeCounter(0), then the first is called twice and the second once, what are their next outputs?</summary><p>The first returns 3 next; the second returns 2. Their environments and count bindings are independent.</p></details>
        <details><summary>3. Coding exercise: create a function makeAdder(amount) that returns a function adding amount to its argument.</summary><p>One solution is <code>const makeAdder = amount =&gt; value =&gt; value + amount;</code>. The inner function closes over the amount binding from that invocation.</p></details>
    </div>
    <h2>Key takeaways</h2><ul><li>A closure combines a function with access to its lexical environment.</li><li>It retains bindings, so later calls can read or change shared state.</li><li>Each factory call can create independent state; reachability determines how long captured data stays available.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references">
        <li><b>Language guide:</b> MDN, <i>Closures</i>, with lexical-scope, loop, and callback examples. <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures" target="_blank" rel="noopener noreferrer">Read the guide</a>.</li>
        <li><b>Language specification:</b> ECMAScript specification, execution contexts and lexical environments. <a href="https://tc39.es/ecma262/multipage/executable-code-and-execution-contexts.html#sec-lexical-environments" target="_blank" rel="noopener noreferrer">Read the specification section</a>.</li>
    </ol>
</div>`,

        'cnn': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Calculate a convolutional feature map, predict its dimensions from kernel/stride/padding, and explain local connectivity, shared weights, and pooling.</p></aside>
    <h2>Why convolutional networks?</h2>
    <p>An image has local structure: nearby pixels often form edges and textures, and useful patterns can appear at many positions. A dense network treats every input-to-unit connection separately. A convolutional network instead applies a small learned filter across local patches and reuses the same weights at each location. This reduces parameter count and builds a spatial feature map.</p>
    <h2>Prerequisites and the convolution operation</h2>
    <p>Think of a grayscale image as a matrix. A kernel is a smaller matrix of weights. At each valid location, multiply overlapping entries and add them (plus an optional bias) to produce one output. Deep-learning libraries commonly call this operation convolution even though most compute cross-correlation: the kernel is not flipped. The learned-filter intuition is unchanged, but precise terminology matters.</p>
    <p>For one channel, input <var>X</var>, kernel <var>K</var>, stride <var>S</var>, and zero padding <var>P</var>, each output position is a local weighted sum. With dilation 1, square input size <var>N</var> and kernel size <var>F</var> produce <var>⌊(N + 2P − F)/S⌋ + 1</var> output positions per spatial dimension. For multiple channels, a filter spans all input channels and sums their contributions. Multiple filters create multiple output channels.</p>
    <h2>Interactive convolution, stride, padding, and pooling</h2>
    <p>Change the kernel, stride, or zero-padding amount. Step moves the kernel through the input and identifies the current receptive field. The feature map values are the actual cross-correlation results. The pooling control applies non-overlapping 2 × 2 max pooling with stride 2.</p>
    <section class="nn-demo" aria-labelledby="cnn-demo-title"><h3 id="cnn-demo-title">Convolution lab</h3>
        <div class="nn-control-grid cnn-controls">
            <label>Kernel <select id="cnn-kernel"><option value="edge">Vertical edge</option><option value="blur">Box blur</option><option value="identity">Center identity</option></select></label>
            <label>Stride <select id="cnn-stride"><option value="1">1</option><option value="2">2</option></select></label>
            <label>Zero padding per side <select id="cnn-padding"><option value="0">0</option><option value="1">1</option></select></label>
            <label class="cnn-check-label"><input id="cnn-pooling" type="checkbox"> Apply 2 × 2 max pooling</label>
        </div>
        <div class="nn-button-row"><button id="cnn-step" class="nn-demo-button primary" type="button">Move kernel</button><button id="cnn-reset" class="nn-demo-button" type="button">Reset position</button></div>
        <div class="cnn-visual-grid"><div><h4>Input image</h4><div id="cnn-input-grid" class="matrix-grid" aria-label="Input image matrix"></div></div><div><h4>Kernel</h4><div id="cnn-kernel-grid" class="matrix-grid small-matrix" aria-label="Convolution kernel matrix"></div></div><div><h4>Feature map</h4><div id="cnn-feature-map" class="matrix-grid" aria-live="polite"></div></div></div>
        <p id="cnn-result" class="nn-live-result" aria-live="polite"></p>
        <div id="cnn-pooled-wrap" hidden><h4>Pooled feature map</h4><div id="cnn-pooled-map" class="matrix-grid small-matrix"></div></div>
    </section>
    <h2>Worked example</h2>
    <div class="worked-example"><p><strong>Given.</strong> A <var>5 × 5</var> input and a <var>3 × 3</var> kernel. Let <var>N</var> be input width, <var>F</var> kernel width, <var>P</var> padding per side, and <var>S</var> stride.</p><p><strong>Formula.</strong> For dilation 1, output width (and likewise height) is:</p><p class="nn-equation">⌊(N + 2P − F)/S⌋ + 1</p><p><strong>Substitute the settings.</strong></p><p class="nn-equation">P = 0, S = 1: ⌊(5 + 0 − 3)/1⌋ + 1 = 3<br>P = 0, S = 2: ⌊(5 + 0 − 3)/2⌋ + 1 = 2<br>P = 1, S = 1: ⌊(5 + 2 − 3)/1⌋ + 1 = 5</p><p><strong>Interpretation.</strong> The outputs are <var>3 × 3</var>, <var>2 × 2</var>, and <var>5 × 5</var>. Padding changes boundary coverage and dimensions; it does not add learned information.</p></div>
    <h2>Pooling and architecture</h2>
    <p>Max pooling takes the largest value in each local window; average pooling takes its mean. Pooling reduces spatial dimensions, but can discard location detail and is not mandatory in every modern architecture. A common image path is convolution → activation → optional pooling, repeated before a classifier. Early layers often respond to local patterns; later layers combine them. A filter's parameters are shared across locations, while different filters learn different responses.</p>
    <h2>Practical Python example</h2>
    <pre><code class="language-python">def conv2d(image, kernel, stride=1, padding=0):
    height, width = len(image), len(image[0])
    kh, kw = len(kernel), len(kernel[0])
    padded = [[0] * (width + 2 * padding) for _ in range(height + 2 * padding)]
    for row in range(height):
        for col in range(width):
            padded[row + padding][col + padding] = image[row][col]
    out_h = (len(padded) - kh) // stride + 1
    out_w = (len(padded[0]) - kw) // stride + 1
    output = []
    for out_row in range(out_h):
        row_values = []
        for out_col in range(out_w):
            total = 0
            for kr in range(kh):
                for kc in range(kw):
                    total += padded[out_row*stride+kr][out_col*stride+kc] * kernel[kr][kc]
            row_values.append(total)
        output.append(row_values)
    return output

image = [[1, 2, 0], [0, 1, 3], [2, 1, 1]]
identity = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
print(conv2d(image, identity, padding=1))  # same values as the input</code></pre>
    <p>The nested loops make the shared-weight operation explicit. With output height H_out, width W_out, C_in input channels, C_out filters, and a K × K kernel, a dense convolution takes O(H_out W_out C_in C_out K²) operations and has O(C_in C_out K²) weights (plus biases). Storing the input and output feature maps takes O(HW C_in + H_out W_out C_out) space; training frameworks usually retain more activations for backpropagation. Production libraries use optimized kernels and support batches, channels, dilation, and hardware acceleration.</p>
    <h2>Applications and limitations</h2><p>CNNs are used in image classification, object detection, medical imaging, video, and other grid-like data. Their local connectivity and weight sharing are useful inductive biases, not guarantees: they can be sensitive to distribution shifts, miss long-range relationships without additional mechanisms, and inherit biases from data. A feature map is a learned response, not necessarily a clean semantic label.</p>
    <h2>Check your understanding</h2><div class="nn-questions">
        <details><summary>1. Why does one convolutional filter use the same weights at every image location?</summary><p>Weight sharing encodes the assumption that a pattern such as an edge may be useful wherever it occurs, while greatly reducing the number of parameters.</p></details>
        <details><summary>2. What is a receptive field?</summary><p>It is the region of the input that can influence one output activation. For a single convolution it is the kernel footprint; stacked layers expand it.</p></details>
        <details><summary>3. Does padding make an image larger with new measured pixels?</summary><p>No. Zero padding adds constant boundary values to control computation and output size. It does not add observed image content.</p></details>
        <details><summary>4. What information can max pooling discard?</summary><p>It keeps the strongest value in a window but loses the exact location and other values in that window.</p></details>
        <details><summary>5. Do convolution layers always flip the kernel?</summary><p>The mathematical convolution flips it, but common deep-learning APIs implement cross-correlation without flipping and still call the layer convolution.</p></details>
    </div>
    <h2>Practice problems</h2><div class="nn-questions">
        <details><summary>1. A 7 × 7 input uses a 3 × 3 kernel, padding 1, and stride 2. What is each output dimension?</summary><p>⌊(7 + 2 − 3)/2⌋ + 1 = ⌊6/2⌋ + 1 = 4, so the output is 4 × 4.</p></details>
        <details><summary>2. A 2 × 2 patch is [[1, 2], [0, 3]] and the kernel is [[1, −1], [2, 0]]. Find the cross-correlation value.</summary><p>1·1 + 2·(−1) + 0·2 + 3·0 = −1.</p></details>
        <details><summary>3. Coding exercise: for a 32 × 32 RGB input and 12 filters of size 3 × 3, how many weights and biases are learned if stride/padding are ignored?</summary><p>Each filter has 3 × 3 × 3 = 27 weights and one bias. Total parameters are 12 × 28 = 336. Spatial size and stride do not change this parameter count.</p></details>
    </div>
    <h2>Key takeaways</h2><ul><li>Convolutions compute local weighted sums with weights shared across positions.</li><li>Stride and padding determine feature-map dimensions; pooling is a separate downsampling operation.</li><li>Channels, filters, and nonlinearities let layers build richer spatial representations.</li></ul>
    <h2>References and further reading</h2><ol class="nn-references">
        <li><b>University lecture:</b> Stanford CS231n, Lecture 5, convolutional neural networks. Covers filters, feature maps, padding, stride, and pooling. <a href="https://cs231n.stanford.edu/slides/2025/lecture_5.pdf" target="_blank" rel="noopener noreferrer">View the lecture slides</a>.</li>
        <li><b>Official documentation:</b> PyTorch <code>Conv2d</code> describes input/output shapes, stride, padding, dilation, and groups. <a href="https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html" target="_blank" rel="noopener noreferrer">Read the API reference</a>.</li>
        <li><b>Peer-reviewed research:</b> Yann LeCun, Léon Bottou, Yoshua Bengio, and Patrick Haffner, “Gradient-Based Learning Applied to Document Recognition,” <i>Proceedings of the IEEE</i> 86(11), 2278–2324 (1998), DOI <a href="https://doi.org/10.1109/5.726791" target="_blank" rel="noopener noreferrer">10.1109/5.726791</a>. It describes convolutional networks for document and handwriting recognition and demonstrates learned features for image-like inputs. <a href="https://bottou.org/papers/lecun-98h" target="_blank" rel="noopener noreferrer">Author-hosted paper record and PDF</a>.</li>
    </ol>
</div>`,

        'sliding-window': `
<div class="lesson-article">
    <aside class="nn-callout"><strong>Learning goals</strong><p>Recognize contiguous-range problems, maintain a window's state efficiently, and identify when a variable-size window is valid.</p></aside>
    <h2>What is the sliding-window pattern?</h2>
    <p>A sliding window tracks a contiguous range in an array or string. Instead of recomputing a statistic for each range, update it as the left or right boundary moves. The pattern is useful when neighboring ranges overlap and the state can be updated cheaply.</p>
    <h2>Fixed-size window</h2>
    <p>For a window of length <var>k</var>, calculate the first sum once. To move one position right, subtract the outgoing value and add the incoming value:</p>
    <p class="nn-equation">sum<sub>next</sub> = sum<sub>current</sub> − outgoing + incoming</p>
    <div class="worked-example"><p><strong>Given.</strong> Values <code>[2, 1, 5, 1, 3, 2]</code>, fixed window size <var>k</var> = 3.</p><p><strong>Initialize by summing the first window.</strong></p><p class="nn-equation">2 + 1 + 5 = 8</p><p><strong>Slide right using the previous sum.</strong> Subtract the outgoing item and add the incoming item.</p><p class="nn-equation">8 − 2 + 1 = 7<br>7 − 1 + 3 = 9<br>9 − 5 + 2 = 6</p><p><strong>Result and cost.</strong> The maximum is <var>9</var> for <code>[5, 1, 3]</code>. The first sum costs <var>O(k)</var>; each later shift costs <var>O(1)</var>, for <var>O(n)</var> total time and <var>O(1)</var> extra space.</p></div>
    <section class="nn-demo" aria-labelledby="window-demo-title"><h3 id="window-demo-title">Move a window through the sequence</h3>
        <label class="nn-select-label">Window type <select id="window-mode"><option value="fixed">Fixed size: maximum sum</option><option value="variable">Variable size: longest sum ≤ target (non-negative values)</option></select></label>
        <div class="nn-control-grid"><label id="window-size-label">Window length k <output id="window-size-value">3</output><input id="window-size" type="range" min="1" max="6" value="3" step="1"></label><label id="window-target-label" hidden>Target sum <output id="window-target-value">7</output><input id="window-target" type="range" min="2" max="14" value="7" step="1"></label></div>
        <div class="nn-button-row"><button id="window-step" class="nn-demo-button primary" type="button">Move window</button><button id="window-reset" class="nn-demo-button" type="button">Reset</button></div>
        <div id="window-array" class="sliding-array" aria-label="Sequence with active window"></div>
        <p id="window-result" class="nn-live-result" aria-live="polite"></p>
    </section>
    <h2>Variable-size windows</h2>
    <p>For non-negative values, a common task is the longest contiguous range with sum at most a target. Expand the right boundary and add its value. While the sum is too large, advance the left boundary and subtract outgoing values. Every element enters once and leaves at most once, giving <var>O(n)</var> time and <var>O(1)</var> extra space.</p>
    <p>The non-negative assumption matters: with negative values, advancing the left boundary does not guarantee that the sum decreases. A different method, often involving prefix sums and a data structure, may be needed. Sliding window is not a universal shortcut for every subarray problem.</p>
    <h2>Code and complexity</h2>
    <pre><code class="language-python">def max_fixed_sum(values, k):
    if not 1 &lt;= k &lt;= len(values):
        raise ValueError("k must fit inside the sequence")
    current = 0
    for index in range(k):
        current += values[index]
    best = (current, 0)
    for right in range(k, len(values)):
        current += values[right] - values[right - k]
        left = right - k + 1
        if current &gt; best[0]:
            best = (current, left)
    return best

print(max_fixed_sum([2, 1, 5, 1, 3, 2], 3))  # (9, 2)</code></pre>
    <p>The function returns the best sum and its starting index. It visits each input element once, so time is <var>O(n)</var>; the rolling state and result use <var>O(1)</var> extra space. A variable window also stays <var>O(n)</var> when each pointer moves only forward.</p>
    <h2>Applications and misconceptions</h2><p>Applications include rolling averages, fixed-length event counters, longest substrings under constraints, and subarray sums. A fixed window has a known width; a variable window changes width to maintain a condition. Prefix sums can also answer range-sum queries, but do not automatically solve every constraint problem. The method relies on the structure of the condition, not just the word “subarray.”</p>
    <h2>Check your understanding</h2><div class="nn-questions">
        <details><summary>1. Why is the fixed-size update constant time?</summary><p>The old and new windows overlap in all but one value on each edge. Subtract the outgoing value and add the incoming value instead of summing k values again.</p></details>
        <details><summary>2. Why do both pointers moving forward give O(n), not O(n²)?</summary><p>Each index is crossed by the right pointer once and the left pointer at most once. Their total movement is linear.</p></details>
        <details><summary>3. Why does the variable sum ≤ target method need non-negative values?</summary><p>Removing a leftmost non-negative value cannot increase the sum. With negative values, shrinking may increase the sum, so the invariant no longer supports that greedy movement.</p></details>
        <details><summary>4. What should be checked before using a window technique?</summary><p>Check that the range is contiguous and that adding/removing boundary elements updates the maintained state correctly; for variable windows, verify the constraint is monotone under expansion and contraction.</p></details>
        <details><summary>5. Does the pattern always use sums?</summary><p>No. It can maintain counts, frequency maps, distinct-value sets, minima, maxima, or other state, depending on the problem.</p></details>
    </div>
    <h2>Practice problems</h2><div class="nn-questions">
        <details><summary>1. For [2, 1, 5, 1, 3, 2] and k=3, list all fixed-window sums and the maximum.</summary><p>The sums are 8, 7, 9, and 6. The maximum is 9, starting at index 2.</p></details>
        <details><summary>2. The rolling sum is 12; the outgoing value is 4 and incoming value is 7. What is the next sum?</summary><p>12 − 4 + 7 = 15.</p></details>
        <details><summary>3. Coding exercise: adapt the function to return the ending index too.</summary><p>When a new best is found at start <code>left</code>, the inclusive end is <code>left + k − 1</code>. Store both indexes with the sum.</p></details>
    </div>
    <h2>Key takeaways</h2><ul><li>Reuse the previous window's state when ranges overlap.</li><li>State the window invariant and the assumptions that justify pointer movement.</li><li>When each pointer advances at most n times, total work is O(n).</li></ul>
    <h2>References and further reading</h2><ol class="nn-references">
        <li><b>University resource:</b> MIT CSAIL, <i>Sliding Window Algorithm</i>, a worked window computation over a signal. <a href="https://people.csail.mit.edu/hasinoff/320/sliding-notes.pdf" target="_blank" rel="noopener noreferrer">Open the course PDF</a>.</li>
        <li><b>University course:</b> Princeton, <i>Algorithms, 4th Edition</i>, analysis and implementation material for searching and array algorithms. <a href="https://algs4.cs.princeton.edu/" target="_blank" rel="noopener noreferrer">Browse the course text and code</a>.</li>
    </ol>
</div>`,
    };

    const $ = (root, selector) => root.querySelector(selector);
    const format = value => Number(value).toFixed(2).replace(/\.00$/, '');

    function mountBinarySearch(root) {
        const values = [1, 3, 5, 7, 9, 11, 13];
        const target = $(root, '#bs-target'), array = $(root, '#bs-array'), state = $(root, '#bs-state');
        const step = $(root, '#bs-step');
        let low, high, done;
        function render(message) {
            const mid = low <= high ? Math.floor(low + (high - low) / 2) : -1;
            array.innerHTML = values.map((value, index) => {
                const tags = [];
                if (index === low && low <= high) tags.push('low');
                if (index === mid) tags.push('mid');
                if (index === high && low <= high) tags.push('high');
                return `<div class="bs-cell ${tags.join(' ')}" aria-label="Index ${index}, value ${value}${tags.length ? ', ' + tags.join(', ') : ''}"><small>${tags.join(' / ') || 'index ' + index}</small><b>${value}</b></div>`;
            }).join('');
            window.conceptLabMath.setText(state, message || `Target ${target.value}. Candidate interval: [${low}, ${high}].`);
            step.disabled = done;
        }
        function reset() { low = 0; high = values.length - 1; done = false; step.textContent = 'Compare middle'; render(); }
        step.addEventListener('click', () => {
            if (low > high) { done = true; render(`Target ${target.value} is absent: the candidate interval is empty.`); return; }
            const mid = Math.floor(low + (high - low) / 2), value = values[mid], wanted = Number(target.value);
            if (value === wanted) { done = true; render(`Found ${wanted} at index ${mid}.`); }
            else if (value < wanted) { low = mid + 1; render(`${value} < ${wanted}, so discard indexes ${mid} and below. New interval: [${low}, ${high}].`); }
            else { high = mid - 1; render(`${value} > ${wanted}, so discard indexes ${mid} and above. New interval: [${low}, ${high}].`); }
            if (!done && low > high) { done = true; render(`Target ${wanted} is absent: the candidate interval is empty.`); }
        });
        target.addEventListener('change', reset);
        $(root, '#bs-reset').addEventListener('click', reset);
        reset();
    }

    function mountProcesses(root) {
        const select = $(root, '#proc-cores'), tasksEl = $(root, '#proc-tasks'), timelineEl = $(root, '#proc-timeline'), result = $(root, '#proc-result');
        const stepButton = $(root, '#proc-step'), runButton = $(root, '#proc-run');
        const initial = [{ name: 'A', total: 3 }, { name: 'B', total: 2 }, { name: 'C', total: 4 }];
        let tasks, timeline, tick, cursor, finished;
        function render() {
            tasksEl.innerHTML = tasks.map(task => `<div class="process-task"><b>Task ${task.name}</b><span>${task.remaining ? `${task.remaining} time units remaining` : 'Complete'}</span><div class="process-task-bar"><i style="width:${100 * (task.total - task.remaining) / task.total}%"></i></div></div>`).join('');
            timelineEl.innerHTML = timeline.length ? timeline.map(item => `<span class="process-slot"><small>t${item.tick} · core ${item.core}</small><b>${item.name}</b></span>`).join('') : '<span class="process-empty">No execution yet</span>';
            window.conceptLabMath.setText(result, finished ? `All tasks complete after ${tick} time units with ${select.value} core(s).` : `Elapsed time: ${tick}. Each core runs at most one task per time unit; task order rotates.`);
            stepButton.disabled = finished; runButton.disabled = finished;
        }
        function reset() { tasks = initial.map(task => ({ ...task, remaining: task.total })); timeline = []; tick = 0; cursor = 0; finished = false; render(); }
        function advance() {
            if (finished) return;
            const slots = [];
            for (let core = 1; core <= Number(select.value); core++) {
                let checked = 0;
                while (checked < tasks.length && tasks[cursor].remaining === 0) { cursor = (cursor + 1) % tasks.length; checked++; }
                if (checked === tasks.length) break;
                const task = tasks[cursor];
                task.remaining--;
                slots.push({ tick: tick + 1, core, name: task.name });
                cursor = (cursor + 1) % tasks.length;
            }
            timeline.push(...slots);
            tick++;
            finished = tasks.every(task => task.remaining === 0);
            render();
        }
        select.addEventListener('change', reset);
        stepButton.addEventListener('click', advance);
        runButton.addEventListener('click', () => { while (!finished) advance(); });
        $(root, '#proc-reset').addEventListener('click', reset);
        reset();
    }

    function mountNormalization(root) {
        const target = $(root, '#norm-tables'), result = $(root, '#norm-result');
        const stages = {
            raw: {
                text: 'Repeated student, course, and instructor facts appear in the original rows.',
                tables: [['Enrollment (original)', ['student_id', 'course_id', 'student_name', 'course_name', 'instructor_id', 'instructor_name', 'grade'], [['S1', 'C10', 'Asha', 'Databases', 'I7', 'Lin', 'A'], ['S2', 'C10', 'Mina', 'Databases', 'I7', 'Lin', 'B'], ['S1', 'C20', 'Asha', 'Networks', 'I9', 'Rao', 'A-']]]]
            },
            '2nf': {
                text: 'Student and course facts move to tables keyed by their own IDs. Enrollment keeps the full composite key and grade.',
                tables: [['Student', ['student_id', 'student_name'], [['S1', 'Asha'], ['S2', 'Mina']]], ['Course', ['course_id', 'course_name', 'instructor_id', 'instructor_name'], [['C10', 'Databases', 'I7', 'Lin'], ['C20', 'Networks', 'I9', 'Rao']]], ['Enrollment', ['student_id', 'course_id', 'grade'], [['S1', 'C10', 'A'], ['S2', 'C10', 'B'], ['S1', 'C20', 'A-']]]]
            },
            '3nf': {
                text: 'Instructor name is stored once under instructor_id, removing the instructor_id → instructor_name dependency from Course.',
                tables: [['Student', ['student_id', 'student_name'], [['S1', 'Asha'], ['S2', 'Mina']]], ['Instructor', ['instructor_id', 'instructor_name'], [['I7', 'Lin'], ['I9', 'Rao']]], ['Course', ['course_id', 'course_name', 'instructor_id'], [['C10', 'Databases', 'I7'], ['C20', 'Networks', 'I9']]], ['Enrollment', ['student_id', 'course_id', 'grade'], [['S1', 'C10', 'A'], ['S2', 'C10', 'B'], ['S1', 'C20', 'A-']]]]
            }
        };
        function render(stage) {
            const data = stages[stage];
            window.conceptLabMath.setText(result, data.text);
            target.innerHTML = data.tables.map(([name, columns, rows]) => `<section class="normalization-table"><h4>${name}</h4><div class="table-scroll"><table><thead><tr>${columns.map(column => `<th scope="col">${column}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`).join('');
            root.querySelectorAll('[data-normal-form]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.normalForm === stage)));
        }
        root.querySelectorAll('[data-normal-form]').forEach(button => button.addEventListener('click', () => render(button.dataset.normalForm)));
        render('raw');
    }

    function mountRest(root) {
        const method = $(root, '#rest-method'), resource = $(root, '#rest-resource'), title = $(root, '#rest-title');
        const request = $(root, '#rest-request').querySelector('code'), response = $(root, '#rest-response').querySelector('code'), status = $(root, '#rest-status');
        const send = $(root, '#rest-send');
        function run() {
            const verb = method.value, path = resource.value;
            const body = verb === 'POST' ? { title: title.value.trim() } : null;
            request.textContent = `${verb} ${path} HTTP/1.1\nAccept: application/json${body ? '\nContent-Type: application/json\n\n' + JSON.stringify(body, null, 2) : ''}`;
            let code, payload;
            if (verb === 'POST' && path === '/articles' && body.title) { code = 201; payload = { id: 2, ...body }; }
            else if (verb === 'POST' && path === '/articles' && !body.title) { code = 400; payload = { detail: 'Title must not be empty.' }; }
            else if (verb === 'GET' && path === '/articles') { code = 200; payload = [{ id: 1, title: 'REST basics' }]; }
            else if (verb === 'GET' && path === '/articles/1') { code = 200; payload = { id: 1, title: 'REST basics' }; }
            else if (verb === 'GET') { code = 404; payload = { detail: 'Article not found.' }; }
            else { code = 405; payload = { detail: 'This mock supports POST only on /articles.' }; }
            const headers = code === 201 ? 'Content-Type: application/json\nLocation: /articles/2' : 'Content-Type: application/json';
            response.textContent = `HTTP/1.1 ${code} ${code === 200 ? 'OK' : code === 201 ? 'Created' : code === 400 ? 'Bad Request' : code === 404 ? 'Not Found' : 'Method Not Allowed'}\n${headers}\n\n${JSON.stringify(payload, null, 2)}`;
            status.textContent = `Local mock response: ${code}. No network request was sent.`;
        }
        send.addEventListener('click', run);
        $(root, '#rest-reset').addEventListener('click', () => { request.textContent = ''; response.textContent = ''; status.textContent = 'Choose a request and send it to the local simulation.'; });
        method.addEventListener('change', () => { title.disabled = method.value !== 'POST'; });
        title.disabled = method.value !== 'POST';
    }

    function mountLstm(root) {
        const inputs = ['f', 'i', 'g', 'o'].map(name => $(root, `#lstm-${name}`));
        const outputs = ['f', 'i', 'g', 'o'].map(name => $(root, `#lstm-${name}-value`));
        const result = $(root, '#lstm-result');
        let cell = 0, timestep = 0;
        function updateLabels() { inputs.forEach((input, index) => outputs[index].textContent = Number(input.value).toFixed(2)); }
        inputs.forEach(input => input.addEventListener('input', updateLabels));
        $(root, '#lstm-step').addEventListener('click', () => {
            const [forget, input, candidate, output] = inputs.map(item => Number(item.value));
            const previous = cell;
            cell = forget * previous + input * candidate;
            const hidden = output * Math.tanh(cell);
            timestep++;
            window.conceptLabMath.setText(result, `Step ${timestep}: c${timestep} = ${format(forget)} × ${format(previous)} + ${format(input)} × ${format(candidate)} = ${format(cell)}; h${timestep} = ${format(output)} × tanh(${format(cell)}) = ${format(hidden)}.`);
        });
        $(root, '#lstm-reset').addEventListener('click', () => { cell = 0; timestep = 0; window.conceptLabMath.setText(result, 'Start with c₀ = 0. Adjust the gates, then process a timestep.'); });
        updateLabels();
    }

    function mountClosures(root) {
        const list = $(root, '#closure-counters');
        let id = 0;
        function createCounter(start) { let count = start; return { next: () => ++count, current: () => count }; }
        function addCounter() {
            id++;
            const counter = createCounter(0);
            const card = document.createElement('section');
            card.className = 'closure-card';
            const title = document.createElement('h4'); title.textContent = `Closure ${id}`;
            const environment = document.createElement('p'); environment.className = 'closure-environment'; environment.textContent = `Retained binding: count = ${counter.current()}`;
            const button = document.createElement('button'); button.type = 'button'; button.className = 'nn-demo-button'; button.textContent = 'Call next()';
            button.addEventListener('click', () => { const value = counter.next(); environment.textContent = `Retained binding: count = ${value}`; });
            card.append(title, environment, button); list.append(card);
        }
        $(root, '#closure-create').addEventListener('click', addCounter);
        $(root, '#closure-clear').addEventListener('click', () => { list.replaceChildren(); id = 0; });
        addCounter();
    }

    function mountCnn(root) {
        const image = [[0, 0, 0, 0, 0], [0, 1, 1, 0, 0], [0, 1, 1, 0, 0], [0, 1, 1, 1, 0], [0, 0, 0, 0, 0]];
        const kernels = {
            edge: [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]],
            blur: [[1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9]],
            identity: [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
        };
        const kernelNames = { edge: 'Vertical edge', blur: 'Box blur', identity: 'Center identity' };
        const inputEl = $(root, '#cnn-input-grid'), kernelEl = $(root, '#cnn-kernel-grid'), mapEl = $(root, '#cnn-feature-map'), result = $(root, '#cnn-result');
        const selector = $(root, '#cnn-kernel'), strideEl = $(root, '#cnn-stride'), paddingEl = $(root, '#cnn-padding'), poolingEl = $(root, '#cnn-pooling');
        const pooledWrap = $(root, '#cnn-pooled-wrap'), pooledEl = $(root, '#cnn-pooled-map');
        let output = [], cursor = 0;
        const paddedImage = padding => Array.from({ length: image.length + 2 * padding }, (_, row) => Array.from({ length: image[0].length + 2 * padding }, (_, col) => image[row - padding]?.[col - padding] ?? 0));
        function compute() {
            const stride = Number(strideEl.value), padding = Number(paddingEl.value), kernel = kernels[selector.value], padded = paddedImage(padding);
            const rows = Math.floor((padded.length - 3) / stride) + 1, cols = Math.floor((padded[0].length - 3) / stride) + 1;
            output = Array.from({ length: rows }, (_, row) => Array.from({ length: cols }, (_, col) => {
                let sum = 0;
                for (let kr = 0; kr < 3; kr++) for (let kc = 0; kc < 3; kc++) sum += padded[row * stride + kr][col * stride + kc] * kernel[kr][kc];
                return sum;
            }));
            cursor = Math.min(cursor, rows * cols - 1);
        }
        function matrix(el, values, cellClass, active = -1) {
            const cols = values[0]?.length || 0;
            el.style.setProperty('--matrix-cols', cols);
            el.innerHTML = values.flatMap((row, r) => row.map((value, c) => `<span class="matrix-cell ${cellClass} ${r * cols + c === active ? 'active' : ''}">${Number(value).toFixed(2).replace(/\.00$/, '')}</span>`)).join('');
        }
        function render() {
            compute();
            const rows = output.length, cols = output[0].length, outR = Math.floor(cursor / cols), outC = cursor % cols;
            const stride = Number(strideEl.value), padding = Number(paddingEl.value);
            const activeCoords = new Set();
            for (let r = outR * stride; r < outR * stride + 3; r++) for (let c = outC * stride; c < outC * stride + 3; c++) {
                const ir = r - padding, ic = c - padding;
                if (image[ir]?.[ic] !== undefined) activeCoords.add(ir * image[0].length + ic);
            }
            matrix(inputEl, image, 'input-cell');
            [...inputEl.children].forEach((cell, index) => { if (activeCoords.has(index)) cell.classList.add('active'); });
            matrix(kernelEl, kernels[selector.value], 'kernel-cell');
            matrix(mapEl, output, 'feature-cell', cursor);
            mapEl.setAttribute('aria-label', `${rows} by ${cols} feature map. Current value ${format(output[outR][outC])} at output row ${outR}, column ${outC}.`);
            pooledWrap.hidden = !poolingEl.checked;
            if (poolingEl.checked) {
                const pooled = [];
                for (let r = 0; r + 1 < rows; r += 2) { const row = []; for (let c = 0; c + 1 < cols; c += 2) row.push(Math.max(output[r][c], output[r][c + 1], output[r + 1][c], output[r + 1][c + 1])); pooled.push(row); }
                if (pooled.length) matrix(pooledEl, pooled, 'pooled-cell'); else pooledEl.textContent = 'Feature map is smaller than 2 × 2.';
            }
            window.conceptLabMath.setText(result, `${kernelNames[selector.value]} · stride ${stride} · padding ${padding} · output ${rows} × ${cols}. At position (${outR}, ${outC}), cross-correlation = ${format(output[outR][outC])}.`);
        }
        [selector, strideEl, paddingEl, poolingEl].forEach(control => control.addEventListener('change', () => { cursor = 0; render(); }));
        $(root, '#cnn-step').addEventListener('click', () => { cursor = (cursor + 1) % (output.length * output[0].length); render(); });
        $(root, '#cnn-reset').addEventListener('click', () => { cursor = 0; render(); });
        render();
    }

    function mountSlidingWindow(root) {
        const values = [2, 1, 5, 1, 3, 2], mode = $(root, '#window-mode'), size = $(root, '#window-size'), target = $(root, '#window-target');
        const sizeValue = $(root, '#window-size-value'), targetValue = $(root, '#window-target-value'), array = $(root, '#window-array'), result = $(root, '#window-result');
        let fixedStart, left, right, sum, best, done;
        function reset() {
            fixedStart = 0; left = 0; right = -1; done = false;
            sum = mode.value === 'fixed' ? values.slice(0, Number(size.value)).reduce((total, value) => total + value, 0) : 0;
            best = mode.value === 'fixed'
                ? { length: Number(size.value), sum, start: 0, end: Number(size.value) - 1 }
                : { length: 0, sum: 0, left: 0, right: -1 };
            render();
        }
        function render() {
            const start = mode.value === 'fixed' ? fixedStart : left, end = mode.value === 'fixed' ? fixedStart + Number(size.value) - 1 : right;
            array.innerHTML = values.map((value, index) => `<div class="sliding-cell ${index >= start && index <= end ? 'active' : ''}" aria-label="Index ${index}, value ${value}${index >= start && index <= end ? ', inside current window' : ''}"><small>${index}</small><b>${value}</b></div>`).join('');
            sizeValue.textContent = size.value; targetValue.textContent = target.value;
            $(root, '#window-size-label').hidden = mode.value !== 'fixed';
            $(root, '#window-target-label').hidden = mode.value !== 'variable';
            if (mode.value === 'fixed') {
                window.conceptLabMath.setText(result, done ? `All ${values.length - Number(size.value) + 1} windows checked. Maximum sum ${best.sum} at indexes ${best.start}–${best.end}.` : `Window [${fixedStart}, ${fixedStart + Number(size.value) - 1}] has sum ${sum}. Best so far: ${best.length ? best.sum : sum}.`);
            } else {
                window.conceptLabMath.setText(result, done ? `Finished. Longest valid range is [${best.left}, ${best.right}] (length ${best.length}, sum ${best.sum}).` : `Current window [${left}, ${right}] has sum ${sum}; target ≤ ${target.value}. Best length so far: ${best.length}.`);
            }
            $(root, '#window-step').disabled = done;
        }
        function step() {
            if (mode.value === 'fixed') {
                const k = Number(size.value);
                if (fixedStart < values.length - k) {
                    sum += values[fixedStart + k] - values[fixedStart];
                    fixedStart++;
                    if (!best.length || sum > best.sum) best = { length: k, sum, start: fixedStart, end: fixedStart + k - 1 };
                } else done = true;
            } else if (right < values.length - 1) {
                right++;
                sum += values[right];
                while (sum > Number(target.value) && left <= right) { sum -= values[left]; left++; }
                const length = right - left + 1;
                if (length > best.length) best = { length, sum, left, right };
                if (right === values.length - 1) done = true;
            } else done = true;
            render();
        }
        [mode, size, target].forEach(control => control.addEventListener('input', reset));
        $(root, '#window-step').addEventListener('click', step);
        $(root, '#window-reset').addEventListener('click', reset);
        reset();
    }

    const mounts = {
        'binary-search': mountBinarySearch,
        processes: mountProcesses,
        normalization: mountNormalization,
        rest: mountRest,
        lstm: mountLstm,
        closures: mountClosures,
        cnn: mountCnn,
        'sliding-window': mountSlidingWindow
    };

    window.conceptLabLearningArticles = { bodies, mount: (id, root) => mounts[id]?.(root) };
})();
