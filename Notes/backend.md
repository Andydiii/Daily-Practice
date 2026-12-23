# OPP
## field initializer vs create and fill the fied in constructor:
```java
// With a field initializer, the constructor only adds the starting tasks:
private final List<Task> tasks = new ArrayList<>();

public TaskController() {
    tasks.add(new Task(1, "Task 1", false));
    tasks.add(new Task(2, "Task 2", false));
}

// Or create and fill the list in the constructor:
private final List<Task> tasks;

public TaskController() {
    tasks = new ArrayList<>();

    tasks.add(new Task(1, "Task 1", false));
    tasks.add(new Task(2, "Task 2", false));
}
```
 

## what is interface. what is the difference between interface and class.
- **Interface**: says which operations/functions are available.
- **Implementation class**: contains the code that performs them.
In java, a class is something that can contain actual data and behavior. An interface is mainly a contract that says what behavior a class must provide. e.g.
```java
public interface Animal {
    void makeSound();
}
```
This says: any class cliam be to an `Animal` must have a `makeSound()` method.

# public/private/protected,  static/non-static method, final:
**public/private/protected**: who can call me? 
**static/non-static:** who does the method belong to? Does the method belong to the class or object?

**private** method: can only be called inside the class

**public** method: so the method can be called outside the class. so other methods in other class can also call public method.

**protected** method: code inside same class e.g. `Task`, other classes in the same package e.g. `com.andy.todo_api`, and subclasses can call it.

normal method: has to create the object first before call the method. e.g. has to create a object twosum first and then twosum.main()

static method: no need to create a object first before call the method. for exmaple. we can do TwoSum.main() without creating TwoSum object.

**final**:
`private final TaskRepository taskRepository;`: final means the field must be assigned once and cannot be assigned a different repository later. We assign it in the constructor: `this.taskRepository = taskRepository;`. After that, this would be a compile error: `this.taskRepository = anotherRepository;`

# Compile/run java program
example if we were to run TodoApp.java
```js
javac TodoApp.java // this compiles TodoApp.java then we got TodoApp.class 
javac ./TodoApp.java 
java TodoApp // this runs the main function in the class TodoApp.
```

# Exception handling
第一种写法：用最细节的exception最稳妥
```java
try {
    // 可能发生 exception 的代码. completedTaskStr given by user input, but user could enter something other than number then its not convertable to number. we need try catch
    int completedTaskNum = Integer.parseInt(completedTaskStr) - 1;
    tasks.get(completedTaskNum).completed = true;
    System.out.println((completedTaskNum + 1) + "th task is completed!");
} catch (NumberFormatException e) {
    // 出现 NumberFormatException 时执行
    // 这里只catch住NumberFormatException这个exception
    // 即使没有使用e 也需要声明这个变量
    System.out.println("Please enter a valid number");
} catch (IndexOutOfBoundsException e) {
    System.out.println("That task does not exist.");
}
```
第二种写法直接用parent class `Exception`，但是一般不建议到处都这样写，因为它会把完全不同的问题混在一起，甚至可能隐藏真正的程序 bug。实际发生的可能不是输入错误，而是代码中的 NullPointerException。但程序却告诉用户是输入错误，这会让 debugging 更困难。\
the try catch below will catch all children class of Exception(parent class). 
- Exception
  - RuntimeException
    - NumberFormatException
    - IndexOutOfBoundsException
    - NullPointerException
```java
try {
    //...
} catch (Exception e) {
    // so this will catch both NumberFormatException and IndexOutOfBoundsException
    System.out.println("Invalid input");
}
```

- `throws Exception`: means “if an error occurs inside this method, I’m allowing it to go back to the code that called this method.” It does not create an exception by itself.
```java
void makeDinner() throws Exception {
    cookRice(); // imagine cookRice() might throw an Exception
}

void start() {
    try {
        makeDinner();
    } catch (Exception error) {
        System.out.println("Dinner could not be made");
    }
}
```
If `cookRice()` throws an exception, `makeDinner()` stops. Because it declares throws Exception, the exception travels back to `start()`, its caller. Then `start()` can catch it.

- key difference between `throws Exception` and `throw new Exception(...)`:
`throws Exception` in the method signature: this method may pass an exception to its caller.
`throw new Exception(...)` inside the body: create and throw an exception right now.

# Java Data Structure

## LinkedList:
create linkedlsit:
LinkedList<String> list = new LinkedList<>();

Adding elements:
`list.add("Java"); `          // Adds to the end
`list.addFirst("Python"); `   // Adds to the beginning
`list.addLast("C++");`        // Adds to the end
`list.add(1, "JavaScript"); ` // Inserts at index 1

Accessing elements
`String first = list.getFirst();` // "Python"
`String item = list.get(1);`      // "JavaScript"

Removing elements
`list.removeFirst();` // Removes "Python"
`list.removeLast();`  // Removes "C++"
`list.remove("Java"); `// Removes by object

## Character:
java does not support empty character: `''`, `char prev = '\0'`; // null character, not an empty value
Comparison: `c1 < c2`
Letters or numbers: `Character.isLetterOrDigit(c1)`
tolowercase: `Character.toLowerCase(c1)`;

## Set
```java
Set<Integer> numbers = new HashSet<>();
numbers.add(3);       // true: 3 was added
numbers.add(3);       // false: 3 was already there
numbers.contains(3);  // true
numbers.remove(3);    // true: 3 was removed
numbers.size();       // 0
numbers.isEmpty();    // true
```
| Operation | Java method | Result |
|---|---|---|
| Union | `a.addAll(b)` | Elements in either set |
| Intersection | `a.retainAll(b)` | Elements in both sets |
| Difference | `a.removeAll(b)` | Elements in `a` but not `b` |

## Hashmap
Import the HashMap class: `import java.util.HashMap; ` 
initilize a map: `HashMap<String, String> capitalCities = new HashMap<>();`
Add keys and values (Country, City) `capitalCities.put("England", "London");`
To add a value into a list value: `map.get(i).add(j)`
Access an Item/replace old with new value: `capitalCities.get("England");` (retrun null if a key doesnot exist.)
remove item: `capitalCities.remove("England");`
size: `capitalCities.size();`
loop through a hashmap:
```java
// loop a map's key
for (String i : capitalCities.keySet()) {
  System.out.println(i);
}

// loop a map's value
for (String i : capitalCities.values()) {
  System.out.println(i);
}

// loop a map's key value pair
for (Map.Entry<String, List<String>> entry : map.entrySet()) {
    String key = entry.getKey();
    List<String> words = entry.getValue();

    System.out.println(key + " -> " + words);
}
```
get the value of the key(if there exists one) or return default value: `map.getOrDefault("Apple", 0);`
check existence: `map.containsKey('Apple')`
sort: 
```java
List<Map.Entry<Integer, Integer>> entries = new ArrayList<>(map.entrySet());
entries.sort((a, b) ->
    Integer.compare(b.getValue(), a.getValue())
);
// Using b before a gives descending order.
// Using Integer.compare(a.getValue(), b.getValue()) would give ascending order.
```

## Queue
```java
Queue<Integer> queue = new ArrayDeque<>();

// add element
queue.offer("Allice");
queue.offer("Bob");
queue.offer("Charlie");

// get front 
queue.peek();

// remove and return the front element
queue.poll();

// Remaining queue: [Bob, Charlie]
System.out.println("Remaining: " + queue);
```

## minHeap/priority queue
minheap: `PriorityQueue<Integer> minHeap = new PriorityQueue<>();`
insert a value: `offer(val)` 	O(log n)
Remove and return the minimum: `poll()`	O(log n)
Return the minimum without removing it: `peek()`	O(1)
size: `size()`	O(1)

## Stack(Last in first out)
```java
// Deque means Double-Ended Queue
Deque<Integer> stack = new ArrayDeque<>();

stack.push(10);  // 入栈
stack.push(20);
stack.pop();     // 出栈，得到 20
stack.peek();    // 查看栈顶，得到 10, before use this make sure stack is non-empty. If empty it gives null 

push()    // 放入栈顶
pop()     // 移除并返回栈顶
peek()    // 查看栈顶
isEmpty() // 是否为空
```

## ArrayList
import java.util.ArrayList;
create a empty list: `ArrayList<String> lst = new ArratList<>()`
create a non-empty list : `ArrayList<String> lst = new ArratList<>(List.of("ate", "eat", "aet", "abc", "bca", "eaff"))`
size: `.size()`
get ith element in the list: `lst.get(i)`
add element: `lst.add()`
replace an element: `lst.set(i, "apple")`
update an object: `lst.get(i).fieldName = "newValue"`
check empty: `lst.isEmpty()`
remove element at a specific index: `tasks.remove(i);` (this will return the deleted task)
sort a ArrayList in ascending order [1, 3, 5]: `numbers.sort(Comparator.naturalOrder());`
sort a ArrayList in Descending order [5, 3, 1]: `numbers.sort(Comparator.reverseOrder());`


## Array
Create a new array: 
`String[] cars = new String[] {"Volvo", "BMW", "Ford", "Mazda"};`
// Shortcut (most common) `String[] cars = {"Volvo", "BMW", "Ford", "Mazda"};` \
length: 
`array.length`;
sort a array nums: `arrays.sort(nums)`;


## Scanner
import: `import java.util.Scanner;`
Init scanner: `Scanner scanner = new Scanner(System.in);`
Read a line from user: `String title = scanner.nextLine();`
read a int: `int age = scanner.nextInt();`
read a word: `next()`

## String
**Sort string**:
```java
// We sort a character array because Java strings cannot be modified.
String word = "eat";
char[] letters = word.toCharArray(); // convert a string to a char array
Arrays.sort(letters);
String key = new String(letters); // convert a char array to a string
```
**type**: must declare as `String` not `string`, there is no `string`
**string comparison**: `DO NOT use == but use str1.equals(str2)`
comapre with a char will alawys return false.
**convert text to int**: `Integer.parseInt(str)`
**length**: `str.length()`
**access a index of string**: `str.charAt(i)`
**convert to lower case**: `.toLowerCase()`, time: O(n), space: result in an extra string of length n => O(n)
**remove the nonalphanumeric**: `.reaplceAll("[^a-zA-Z0-9]", "")`, time: O(n), space: result in an extra string of length n => O(n)
**double quotes vs single quotes**: `"a"` is a string of a, `'a'` is a char a
**space**: a string of lengt n causes space of O(n) not O(1).
**immutable & time complexity**: string is immutable in Java, and when we do `str += s.charAt(i)`, each iteration creates a new string and copies the existing string plus the new char. so it costs 1 + 2 + 3 + ... + n time = O(n^2). and each iteration create a new string so 1 + 1 + ... + 1 = O(n)
```java
str = ""
for (int i = 0; i < s.length(); i++) {
    str += s.charAt(i)
}
```



# Encapsulation
## 不允许外部只完成一半操作，从而产生不合理的状态。
```java
/* 
一开始需求只有task.completed = true; 后来产品要求：完成任务时，还要记录完成时间。 原来所有task.completed = true;的地方都得改成
task.completed = true;
task.completedAt = LocalDateTime.now();
你必须找到所有这些地方再逐一添加

而且某个开发者可能只修改了 completed，忘记修改 completedAt
task.completed = true;
// 忘了设置 completedAt
*/

// 使用封装后：
public class Task {
    private boolean completed;
    private LocalDateTime completedAt;

    public void markCompleted() {
        completed = true;
        completedAt = LocalDateTime.now();
    }
}
```

## 防止外部以不完整、不一致的方式修改。
```java
/* 
封装不是为了阻止我们想做的修改，而是为了保证每次修改都遵循统一规则。例如以后“完成任务”不只是修改一个 boolean，还包括：
*/
public void markCompleted() {
    if (completed) {
        return;
    }

    completed = true;
    completedAt = LocalDateTime.now();
    points += 10;
    sendNotification();
}

/*
这时重复完成就可能导致：

重复增加积分
重复发送通知
覆盖原来的完成时间
重复记录日志

所以这里的：

if (completed) {
    return;
}
不是为了阻止正常修改，而是确保“完成任务”这个动作只执行一次。 如果业务上允许重新打开任务，也完全可以提供：
*/
public void reopen() {
    completed = false;
    completedAt = null;
}
/*
外部仍然可以进行我们想要的修改：
*/
task.markCompleted();
task.reopen();
// 只不过不能随便这样修改：
task.completed = false;
// 因为直接修改可能忘记同步清除：completedAt. 从而出现：completed = false, completedAt = 2026-08-23. 任务显示未完成，却仍然有完成时间。
```

## 修改内部实现时，外部代码不需要跟着改
```java
/*
现在 Task 使用：private boolean completed;以后你可能想改成：private String status;

如果 TodoApp 一直直接使用： task.completed
那么修改 field 后，所有使用它的地方都要一起修改。

但如果 TodoApp 使用：task.isCompleted()
那么我们只需要修改 Task 内部：
public boolean isCompleted() {
    return status.equals("COMPLETED");
}

TodoApp 完全不用改变：
String display = task.isCompleted() ? "[x]" : "[ ]";
*/
```

## 更容易排查问题和测试
```java
如果 Task 的状态只能通过：markCompleted() 改变，那么任务状态出现问题时，我们主要检查这个方法。
``` 

# package
## Basics
```java
//是在告诉 Java：这个 class 属于名为 TodoList 的 package（包）。
package TodoList;

public class ContainsDuplicate {
}
//这个 class 的完整名称就不再只是：ContainsDuplicate 而是：TodoList.ContainsDuplicate


// 如果代码写了：
package TodoList;
// 标准结构应该是:
Java practice/
└── TodoList/
    └── ContainsDuplicate.java
// 运行命令时，需要站在 package 文件夹的上一层：
Java practice/
// 然后执行：
javac TodoList/ContainsDuplicate.java
java TodoList.ContainsDuplicate
// 因为 JVM 需要使用完整 class name：
TodoList.ContainsDuplicate
```

## Package in Springboot app
```
src/main/java/          ← Maven 的 Java 源代码目录
com/andy/todo_api/      ← Java package
Task.java               ← class

如果写成：
package java.com.andy.todo_api;
对应路径反而应该是：
src/main/java/java/com/andy/todo_api/Task.java
而且 java.* 是 Java 标准库保留的命名空间，例如：
java.lang
java.util
java.time

com → 组织类型
andy → 个人或公司
todo_api → 项目名称

src/main/java 告诉 Maven“Java 代码从这里开始”，package 只从它后面的目录开始计算。
```



# springboot
## Spring Beans:
### beans overall explan:
```java
@Configuration                 // Spring manages a PasswordConfig object
public class PasswordConfig {
    @Bean                      // Spring manages the returned encoder object
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
```
1. spring only created the objects that are bean when it startups? `A: Spring does not create only beans. It creates and manages beans, but other objects also exist in the app. For example, your code creates a Task with new Task(...), and JPA creates Task objects when loading database rows. Those Task objects are not Spring beans.`
2. for this specific class marked as @configuration, springt mark it bean class, call its ctor, and found the @bean method, so called it immediately after spring called ctor of the bean class? and treat the object returned by this method as another bean? `Yes, both objects are beans in this example. Spring discovers @Configuration, manages a PasswordConfig object, and records that its @Bean method can provide a PasswordEncoder. @Bean tells Spring to keep that returned object and use it as part of the application. Spring calls that method when it creates the encoder bean. It isn’t necessarily called immediately after the PasswordConfig constructor; Spring controls the startup order based on dependencies. By default, these shared beans are created during startup`
3. in my understanding, bean is a object that will be created when app startup, other tyhan this, what is bean for?  `The main benefit of a bean is that Spring can give it to classes that need it. For example, we can later write a registration class like this:`
4. Is there a reason we want to make `passwordEncoder` a bean? 
```
A: Yes. We’ll need the same password behavior in two places:
- Registration: passwordEncoder.encode(password) creates the hash to store.
- Login: passwordEncoder.matches(password, storedHash) checks a submitted password against that hash.
Making it a bean lets Spring pass a PasswordEncoder into both classes. It also gives us one place, PasswordConfig, to choose which encoder the app uses.
It’s not required to make it a bean. We could write new BCryptPasswordEncoder() in each class. The bean is useful here because both features depend on the same password encoding choice.
```
5. one important limit: Spring supplies a bean when another Spring-managed(`bean`) object asks for it, usually through a `constructor`. It does not automatically appear in every object or local variable.
```java
@Service
public class AuthService {
    private final PasswordEncoder passwordEncoder;

    public AuthService(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }

    // Registration will call passwordEncoder.encode(...)
    // Login will call passwordEncoder.matches(...)
}
```

### why we need bean concept?:
The bean concept lets Spring connect the parts of your application. Imagine your `AuthService` needs a `PasswordEncoder` and an `AppUserRepository`. Without Spring managing them, you would create and connect the objects yourself:
```java
PasswordEncoder encoder = new BCryptPasswordEncoder();
AppUserRepository repository = ...;
AuthService authService = new AuthService(encoder, repository);
```
With beans, you declare what `AuthService` needs in its constructor. Spring creates the managed objects and passes them in. This is dependency injection.

It also gives you **one place to configure an object**. For example, if we later change how passwords are encoded, we can change the encoder bean without changing every class that uses `PasswordEncoder`.

You’ve already used this idea with `TaskRepository`: your controller asks for it in its constructor, and Spring supplies it. The password encoder follows the same pattern.

### ways to register as Spring beans so far:
| Your code | How Spring gets the bean |
|---|---|
| `@RestController` on `TaskController` or `service` | Discovers and creates the class |
| `@Bean` on `passwordEncoder()` | Calls the method and keeps its returned object |
| `TaskRepository extends JpaRepository` | Spring Data creates a repository implementation for TaskRepository |

### 


### When Backend starts: Spring creates and manages object for class registered as beans.
`@RestController` tells Spring to register the class as a bean. When we start the springboot app(which is the backend), Spring creates the objects for all beans automatically. Thus all fields in the beans are initialzed as well.

Other common annotations that register classes as beans include `@Service`, `@Repository`, and `@Component`. We’ll introduce those as the project grows.

e.g. our TaskController:
1. Spring finds TaskController through its annotation.
2. Spring creates a TaskController object, which runs its constructor.
3. Your constructor creates the list and the two sample Task objects.
4. The controller is ready to handle requests.
Later, clicking Load Tasks calls getTasks() on that existing controller.




```java
public RegistrationService(PasswordEncoder passwordEncoder) {
    this.passwordEncoder = passwordEncoder;
}
```
Spring sees the constructor needs a PasswordEncoder and supplies the one created by PasswordConfig. That is called dependency injection. Spring also manages the bean’s lifetime and configuration.



## HTTP request handle:
### Status code:
- code `2xx` means successful request:
`200 OK` - general/standard/default status code for all successful request
`201 Created`
`204 No Content` - request was successful, but no data sent back in the response body (common after deleting an item).
- code `4xx` means client-side issue:
`400 Bad Request` - The server cannot process the request because of malformed syntax or a client-side error.
`401 Unauthorized`
`403 Forbidden` - e.g. Todo backend is responding and its security rule is taking effect if someone sending request `GET /tasks` without login 
`404 Not Found` - The server cannot find the requested URL or resource.
`409 Conflict` - describes something already registered.
- code `5xx` means the website's server encountered an error and could not fulfill a valid request from the client
`500 internal server error` - The server hit a generic, unexpected problem and cannot be more specific.
`503 Service Unavailable`: The server is temporarily down for maintenance or overloaded with too much traffic.


### GET: 
when we `return tasks`, Spring Json conversion library 'Jackson', does the conversion automatically from java object to JSON. dont need to call getter ourselve, the library calls the getter to get the value for each field since every field is private.
```java
@RestController
public class TaskController {
    @GetMapping("/tasks")
    public List<Task> getTasks() {
        List<Task> tasks = new ArrayList<Task>();
        Task task = new Task(1, "Task 1", false);
        Task task2 = new Task(2, "Task 2 new", false);
        tasks.add(task);
        tasks.add(task2);
        return tasks;
    }
}
```

an HTTP response can’t send Java objects directly. They need to be converted into a format such as JSON. That conversion is called serialization. The getter’s name determines the JSON property name; its return value determines the JSON value.

| Getter          | JSON field    | Value comes from        |
| --------------- | ------------- | ----------------------- |
| `getId()`       | `"id"`        | Calling `getId()`       |
| `getTitle()`    | `"title"`     | Calling `getTitle()`    |
| `isCompleted()` | `"completed"` | Calling `isCompleted()` |

### POST: 
- `@PostMapping("/tasks")`: routes POST /tasks to this method. Your existing GET method handles the same path with a different HTTP method.
- `@RequestBody`: It is a request DTO(Data transfer obejct): tells Spring to use its JSON converter to convert the incoming JSON body into a `CreateTaskRequest` object. JSON converter creates an `CreateTaskRequest` object and uses `CreateTaskReqeust.setTitle()` to put the incoming value there. If incoming request body is empty e.g. `{}` as request json body, then Spring's JSON convertor creates a `CreateTaskRequestor` object called `requestor` using its no-argument constructor. then the fields all default to null. when we use `requestor.getTitle()` we get `null`.
- request: the parameter holding that object. You can read its title with `request.getTitle()`.
- Task: this method will return the newly created task.
- title == null detects a missing title.
- `title.isBlank()` detects "" or whitespace-only text.
- || skips isBlank() when the title is null.
- new `ResponseStatusException(...)` creates an exception carrying an `HTTP status` and a `reason`.
- throw exits the normal method flow. Spring handles the exception and returns 400.
- `@ResponseStatus(HttpStatus.CREATED)`: Without adding this, if the method completes successfully, backend will send status code `200 ok`. Adding this line will send HTTP status `201 created` when method completes sucessfully.
```java
// 收到 POST /tasks 时，执行下面的方法。
// @requestbody converts the incoming request JSON body into CreateTaskRequest 
@PostMapping("/tasks")
@ResponseStatus(HttpStatus.CREATED) // Adding this line will send HTTP status `201 created` when method completes sucessfully.
public Task createTask(@RequestBody CreateTaskRequest request) {
    String title = request.getTitle();
    // == compares the refernce, does the title refer to NULL. 
    // .equals() compare the content
    if (title == null || title.isBlank()) {
        throw new ResponseStatusException(
            // status code 400
            HttpStatus.BAD_REQUEST,
            // reason for the exception
            "Title must not be blank"
        );
    }

    Task newTask = new Task(nextId, title, false);
    tasks.add(newTask);
    nextId++;
    return newTask;
}
```

### PUT request(including path variables)
- these two methods both works.
```java
// way 1: only one var
@PutMapping("/tasks/{id}/complete")
public Task completeTask(@PathVariable("id") int id) {
    // ...
}

// way 1: multiple vars
@GetMapping("/tasks/{taskId}/comments/{commentId}")
public Comment getComment(
    @PathVariable int taskId,
    @PathVariable int commentId
) {
    // ...
}

// way 2 
// For /tasks/2/comments/8, taskId is 2 and commentId is 8.
@GetMapping("/tasks/{taskId}/comments/{commentId}")
public Comment getComment(
    @PathVariable("taskId") int taskId,
    @PathVariable("commentId") int commentId
) {
    // ...
}
```




## CROS problem: CORS(Cross-Origin Resource Sharing) error when loading tasks 
### Access-Control-Allow-Origin
While connecting my React Todo app to a Spring Boot backend, I encountered a CORS(Cross-Origin Resource Sharing) error when loading tasks. I checked the browser console and saw that the backend returned 200 OK, but the browser blocked the frontend from reading the response. The frontend and backend used different ports, so they were different origins. With guidance, I added `@CrossOrigin` to allow my frontend’s origin and restarted the backend. I verified that the tasks loaded successfully, then tested error handling by stopping the backend and confirming that loading worked again after restarting it.

An origin consists of protocol + hostname + port. Your frontend (http://localhost:5173) and backend (http://localhost:8080) have different ports, so they are different origins.

the backend returned the tasks, but its response was missing Access-Control-Allow-Origin. Therefore, the browser blocked your React code from reading the response.

### Access-control-allow-crendentails
- If the request is set to have `crendentials: "include"`, then browser will send the request with cookie if any. Then if backend only has `@CrossOrigin(origins = "http://localhost:5173")` instead of `@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")`, then the backend will send a response back to the browser, but the react wont be able to raad it and bloked by brower. 
- so the setting is to tell browser what to do. e.g. react tell the browser to include cookie if any. e.g. Spring tells the browser the setting and browser block it or allow it.
- `http.cors(Customizer.withDefaults())` tells Spring Security to use those rules before its authentication checks. For example, before a cross-origin `DELETE`, the browser may send `OPTIONS /tasks/1` to check permission. That `OPTIONS` request has no session cookie. Without Security’s CORS handling, Security could reject it as unauthenticated before the request reaches the controller, so the controller’s @CrossOrigin rule never gets a chance to handle it. With `http.cors(...)`, Security handles that preflight using your CORS configuration. If allowed, the browser can then send the actual `DELETE` with its cookie and CSRF token

For a request that needs a preflight, the browser checks permission first with OPTIONS. If credentialed access is not permitted there, it does not send the actual request.

in simple words, wihtout the line, `OPTIONS /auth/login` would otherwise reach `.anyRequest().authenticated()` which requires the reuqest to be authenticated, but a preflight has no session cookie thus not authenticated, so it could be rejected. the reason we need the `http.cors(Customizer.withDefaults())`  is to let the option bypass the authentication rule so it wont be rejected due to authentication issue. and then it will be answered by response headers: what headers it can contain, can it contain cookie or not, what methods the request can have.



**Why add @CrossOrigin? `@CrossOrigin(origins = "http://localhost:5173")`**

by adding `@CrossOrigin(origins = "http://localhost:5173")` to backend springboot, springboot will add the CORS header to response header automatically then the browser wont block the react app to read the response.

You could write backend code to set response headers manually, but Spring’s CORS support handles that work for you.

**Why can’t React add the permission header?**

Because permission must come from the server sharing the data. A frontend cannot grant itself permission to read another origin’s response. Adding Access-Control-Allow-Origin to your fetch request would not solve this.

**Is browser here same as react app? react app, browser, backend are 3 different things ?**

Yes—React app, browser, and backend are three different things, but the React app runs inside the browser.

| Part          | What it is                                                                                        | In your project                  |
| ------------- | ------------------------------------------------------------------------------------------------- | -------------------------------- |
| **Browser**   | A program that loads pages, runs JavaScript, displays the UI, and enforces browser security rules | Edge                             |
| **React app** | Your frontend JavaScript code running inside the browser                                          | `App`, `TaskCard`, `loadTasks()` |
| **Backend**   | A separate program that receives HTTP requests and returns responses                              | Spring Boot on port `8080`       |

When you click Load Tasks:

Your React code calls `fetch()`.
The browser handles the network request.
Spring Boot receives it and sends a response.
The browser checks CORS before making the response available to your React code.
Your React code reads the JSON and calls setTasks(data).

So the browser can receive the backend response but refuse to let the React app read it. That explains why you saw both 200 OK and a CORS error.


# Data sturcture type delcaration
| Data structure | Primitive allowed? | Example                   |
| -------------- | -----------------: | ------------------------- |
| Array          |              ✅ Yes | `int[] nums`              |
| `List<T>`      |               ❌ No | `List<Integer>`           |
| `Set<T>`       |               ❌ No | `Set<Character>`          |
| `Map<K,V>`     |               ❌ No | `Map<Character, Integer>` |

- Common primitive → wrapper pairs:
int     → Integer
char    → Character
double  → Double
boolean → Boolean
long    → Long
float   → Float
byte    → Byte
short   → Short

# Set up Repository & DB & springboot backend after repository
## pom.xml
A dependency is a library Maven downloads for your Java project. We add two dependencies into `pom.xml` because they do different jobs:
**Spring Data JPA**: `spring-boot-starter-data-jpa` helps your code work with stored tasks. Later, Then code such as repository.save(task) can save a task without us writing the basic SQL ourselves. Spring Data JPA provides that programming interface.
**PostgreSQL JDBC driver**: `org.postgresql:postgresql` lets Java communicate with PostgreSQL. It is the JDBC driver: the software that sends database commands to the PostgreSQL server and receives results. JPA needs a driver for the particular database we chose. 
`Your controller → repository/JPA → PostgreSQL driver → todo_app database`

## application.properties
- added three folowing properties to `TodoApp/todo-api/src/main/resources/application.properties`:
**url**: connect to PostgreSQL on your computer (`localhost`), using port `5432`, and select the `todo_app` database.
**username**: sign in as the PostgreSQL user `postgres`.
**password**: `${DB_PASSWORD}` tells Spring Boot to get the password from a setting outside this file. That way, your password doesn’t go into a file you might commit to Git. Spring Boot supports this placeholder syntax.

| Setting | Where its value comes from |
|---|---|
| `jdbc:postgresql://localhost:5432/todo_app` | `localhost` means PostgreSQL is running on your computer; `5432` is the port selected during installation; `todo_app` is the database you created in pgAdmin. This is the JDBC URL format. ([pgJDBC][1]) |
| `postgres` | The PostgreSQL **database account** you used to connect in pgAdmin. |
| `${DB_PASSWORD}` | Spring reads an external setting named `DB_PASSWORD`. Its value must be the password for that PostgreSQL `postgres` account—the one you set during installation, unless you changed it later. ([docs.spring.io][2]) |

[1]: https://jdbc.postgresql.org/documentation/use/?utm_source=chatgpt.com "Initializing the Driver"

[2]: https://docs.spring.io/spring-boot/reference/features/external-config.html?utm_source=chatgpt.com "Externalized Configuration :: Spring Boot"
```
spring.datasource.url=jdbc:postgresql://localhost:5432/todo_app
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD}
```
- Add this line `spring.jpa.hibernate.ddl-auto=update` to `TodoApp/todo-api/src/main/resources/application.properties`: \
`spring.jpa.hibernate.ddl-auto=update` controls what Hibernate does to the database structure when the backend starts. For this local practice app, update tells it to create a missing table or add missing columns based on your entity.

## Task.java
- when we ask JPA to retrieve a existing task from DB e.g. `taskRepository.findById(10);`:
    1. JPA find the task with id 10
    2. JPA needs a no-argument empty constructor to call `new task()` to create a new empty task object
    3. JPA fills that object's `id`, `title`, `completed`
    4. our code receives the populated object.
- we explicitly write it in the class becuase java does not provide default constructor(empty no-argument ctor) after we have another ctor. so we declared that in case we want to have our own ctor to create a new task in our code.
- When our own code creates a new task, we’ll add a separate constructor such as `Task(String title, boolean completed)` to set those fields. So the two constructors serve different purposes: the empty one lets JPA load rows; the one with arguments lets our code create new users.
- Creating a brand-new task is a different path: our code will construct an `task` with the new `title` and `completed`, then call `save(...)` to insert a row.
```java
@Entity
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    //...

    protected Task() {}
}
```
- `@Entity` tells JPA that Task can be stored as a row in a database table.
- `@Id` marks id as the row’s unique identifier.
- `@GeneratedValue(strategy = GenerationType.IDENTITY)` says the database will generate IDs when we start saving tasks through the repository. our code will create a task with a title but without choosing an ID. When we save it, PostgreSQL generates the ID, and the returned task can include that ID
- `@GeneratedValue` is an annotation on the id field. It tells JPA: “When saving a new Task, generate its ID instead of requiring my code to choose one.”
- `strategy` = names the annotation setting we’re choosing. In Java annotation syntax, it means “set the strategy option to this value.”
- `protected Task() {}` is an empty constructor JPA needs when it builds a Task from a database row. We keep your existing constructor so the current controller still compiles
- `GenerationType` is the type that lists the available ID generation strategies.
- `IDENTITY` is the strategy we chose: let the database generate the ID when it inserts the row. JPA can then put the generated ID back into the saved Task


## TaskRepository.java
`public interface TaskRepository extends JpaRepository<Task, Integer> {}`
- `JpaRepository` is an interface supplied by `Spring Data JPA`. It describes database operations such as `save`, `findAll`, and `findById`.
- `TaskRepository` is your interface. It says, “I want those operations for my Task objects.”
- `Implementation`: There still needs to be an implementation: a class with code that performs those operations. Spring Data creates that implementation when your app starts, so you don’t have to write it yourself. When Spring Boot starts, `Spring Data` creates an implementation for `TaskRepository` that your controller can use.
- `extends`: Because both sides are interfaces, it means TaskRepository inherits the operations declared by JpaRepository. TaskRepository inherits the method declarations from JpaRepository. So a TaskRepository has operations such as save(...) and findById(...) available. The braces can be empty because you don’t need any additional operations yet.
- `JpaRepository<Task, Integer>`: JpaRepository has two type parameters. 
    **First**: the entity(a row in the table. we specified in Task.java) you store, such as Task. 
    **Second**: the Java type of the field marked `@Id`, such as Integer for your Task’s int id. JpaRepository is written for many kinds of data. Those two types tell it which kind you use:
    ```md
    JpaRepository<Task, Integer>
              │     │
              │     └─ type of Task's id
              └─────── type of object being stored
    ```
    or example, Spring then understands save(...) takes a Task, while findById(...) takes a task ID. We write Integer because Java generics use object types; int has the corresponding object type Integer.

- Why need this file?:  It gives your controller a TaskRepository it can call. Later, instead of searching your Java list, the controller can call:  `repository.findById(id);` Spring Data handles that database operation and returns the matching task if one exists. Creating the file alone won’t move data: we still need to change the controller to call the repository.

## AppUserRepository.java
### `Optional<AppUser> findByEmail(String email);`
- why in `taskRepository.java`, we dont have the extra line in body?
A: TaskRepository only needed the methods it inherited from JpaRepository, such as `findById(id)`, `findAll()`, and `save(task)`. For login, we know the user’s email, but we may not know their database ID. JpaRepository does not provide `findByEmail`, so we declare it in AppUserRepository:
- Spring Data JPA reads the method name and creates the query for the `email` field. `Optional<AppUser>` means an email may not exist in the database. We declare the method; we do not write its implementation ourselves.
```java
public interface AppUserRepository extends JpaRepository<___, ___> {
    Optional<AppUser> findByEmail(String email);
}
```

### Constructor & repository
when we run java spring boot app, the beans(e.g. controllers) gets created and initilized automatically. When it creates `TaskController`, Spring supplies the TaskRepository argument(the real implementation) . `this.taskRepository = taskRepository` saves that supplied object in the controller’s field.
```java
public TaskController(TaskRepository taskRepository) {
    this.taskRepository = taskRepository;

    this.tasks = new ArrayList<Task>();
    tasks.add(new Task(1, "Task 1", false));
    tasks.add(new Task(2, "Task 2", false));
}
```

### GET request using findAll()
`findAll()` reads the task rows from PostgreSQL. Your database table is currently empty, so GET will return [] until we update POST to save tasks there. Spring Data supplies the repository method
```java
@GetMapping("/tasks")
public List<Task> getTasks() {
    return taskRepository.findAll();
}
```


### POST request using
`save(newTask)` stores it in the database and returns the saved Task with its generated ID. Your existing @ResponseStatus(HttpStatus.CREATED) still makes a successful POST return 201 Created.
```java
Task newTask = new Task(title, false);
return taskRepository.save(newTask);
```

### PUT request using findById(), orElseThrow()
`orElseThrow`: needs a function that creates exception. 
    - Task found: `orElseThrow(...)` gives you that Task, assigns it to task, and execution reaches `taskRepository.delete(task)`.
    - Task missing: `orElseThrow(...)` throws the exception, so the delete line is never reached.
    - the expression after -> implicitly returns the new exception object to orElseThrow. Then orElseThrow throws it. You don’t write return or throw inside this short lambda.
`() -> {}`: is a lambda function but java uses `->` as arrow (js uses `=>`), `()` means it taks no arguments.
`findById(id)`: looks for the task in PostgreSQL.
`save(target)`: writes that change to PostgreSQL and returns the updated task.
```java
@PutMapping("/tasks/{id}/complete")
public Task markCompleted(@PathVariable int id) {
    
    Task target = taskRepository.findById(id).orElseThrow(() -> { 
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "Failed to find the task");
    });

    target.setCompleted();
    return taskRepository.save(target);
}
```

### Patch vs PUT
`PATCH` means change part of an existing resource. `PUT` means create or replace the state of the resource at that URL
```java
// For a task that currently looks like this:
{"id": 3, "title": "Learn SQL", "completed": false}
```
PATCH /tasks/3 with {"title":"Practice SQL"} means change the title and leave completed as false.
PUT /tasks/3 would normally provide the task’s complete new state, including its title and completion status.
current existing PUT /tasks/{id}/complete is a dedicated action endpoint that you already built;

### Delete(deleteById and delete):
- `@ResponseStatus(HttpStatus.NO_CONTENT)` returns `204 No Content` when successful
- way one to delete from repository: `deleteById()`;
```java
@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public void deleteProduct(Long id) {
        // Optional check to ensure it exists before trying to delete
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id); //
        }
    }
}
```

- delete By Entity Object: `delete()`
```java
public void deleteProduct(Product product) {
    productRepository.delete(product); 
}
```


### When does .save() update the exisiting task VS create a new task into DB?
- `save()` looks at the Task’s ID to choose a path. With your current int id and no version field, the simplified logic is:
- `save(new Task("Learn SQL", false))` starts with ID 0 and takes the create path. save(target) receives the task you already loaded with findById(id), so it has an ID and takes the update path. Internally, Spring Data JPA uses persist() for a new entity and merge() for one it considers existing

```java
if (task.getId() == 0) {
    // New task: insert it
} else {
    // Existing task: merge its changes
}
```





# postman
- used to send http request from postman to test API (can bypass frontend)

## Why does Postman work without a CORS error?
The Postman desktop app sends HTTP requests outside the browser, so the browser’s CORS restriction does not apply. If you use Postman’s web app, its Desktop Agent can send the request outside the browser too. @CrossOrigin did not authorize Postman; it tells browsers which webpage origins may access the response.

# Authentication:
## Authentication
in a system with login, the backend authenticates the user when they log in. It checks their credentials and, if valid, establishes a session or issues a token. On later requests, it checks the session cookie or token to identify the user again; React does not simply tell the backend “I’m Alice.”
Think of both `session` and `token` as ways to avoid sending your password with every task request.
 
## what happens when user make request:
before a user modify/delete a task, There are two checks:
1. Authentication: Who is making DELETE /tasks/7?
2. Authorization: Does task 7 belong to that user?
Bob can be successfully logged in but still must not be allowed to delete Alice’s task. Our current Todo app has not implemented login yet—we’re designing these checks before adding them.

## Session: the backend remembers you
1. Alice logs in. The backend checks her credentials.
2. The backend creates a session and sends a session ID associated with Alice in a cookie to browser, for example: `session=abc123`
3. When user sends a request e.g. `GET /tasks`, the browser sends that cookie to backend, and then backend looks up `abc123`, then finds `Alice`, and returns the tasks whose `owner_id` is Alice's Id


## Token: the client presents proof on each request
After login, the client receives a token and sends it on later requests, commonly as:
`Authorization: Bearer <token>`
The backend verifies the token before accepting the identity it represents. A JWT is one type: the backend can check its signature and expiry. An opaque token is another type that typically requires a lookup. A token is not trustworthy just because a client sent one.


## password encoding library
### add password encoding librayry into `pom.xml` in `<dependencies>`:
```xml
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-crypto</artifactId>
</dependency>
```

After saving pom.xml, run mvn compile in the todo-api directory. Once it compiles, we’ll create the encoder and use it in registration. We run mvn compile as a quick check after editing pom.xml. Maven reads the new dependency, downloads it if needed, and compiles your Java code. If the dependency declaration has a problem, we can catch it before writing the registration code. It does not start the backend or test the database connection.


# Service

## what service is
A service is a Java class that carries out an operation for your app. `@Service` tells Spring to create and manage an object of that class. That lets Spring pass in the `AppUserRepository` and `PasswordEncoder` it needs.
For a `POST /register` request, the work would be:
```markdown
1. Controller: receives the HTTP request and reads its JSON.
2. AuthService: applies the registration rules and calls the encoder.
3. AppUserRepository: saves the user in PostgreSQL.
4. Controller: sends the HTTP response.
```

Think of the controller as the HTTP entry point, the service as the steps for the task, and the repository as the database access. 

## why we need service? 
The practical difference is where the code lives, not what the app can do. For a small endpoint, putting everything in the controller is reasonable. We’re using a service here to keep the growing registration and login logic easier to follow and change.

We’re adding `AuthService` because registration has several steps: validate the input, look up the email, hash the password, and save the user. Login will also need the repository and password encoder. Keeping those operations in one service leaves the controller focused on receiving requests and returning responses.

```java
// Controller: handles HTTP
@PostMapping("/register")
public ... register(@RequestBody RegisterUserRequest request) {
    return authService.register(request);
}

// Service: carries out registration
public ... register(RegisterUserRequest request) {
    // validate, check email, encode password, save user
}
```

# spring-security-crypto
`spring-security-crypto` gives you `PasswordEncoder` for hashing a password during registration and checking it during login

# dependency spring-boot-starter-security:
Spring Security puts a filter in front of your controllers. Each HTTP request passes through that filter before Spring calls `TaskController` or `AuthController`. The filter can identify the user and apply rules we configure, such as “`/auth/register` is public” and “`/tasks` requires sign-in.”

or the session-based login we’re building, the flow will be:
```markdown
1. Login: The user sends an email and password. Your `AuthService.authenticate(...)` checks them against PostgreSQL.
2. Remember the login: On success, we must tell Spring Security who was authenticated and save that information in a server-side session. The response gives the browser a session cookie.
3. Later `GET /tasks`: The browser sends the cookie. Spring Security finds the session, identifies the user, and checks whether the request is allowed. If allowed, the request reaches `TaskController`; otherwise, it is stopped first. 
```

Your current authenticate(...) only does step 1. Returning a user ID does not by itself create a session or protect an endpoint. That is the connection we’ll implement next.

There is one more check beyond “signed in”: when someone requests `/tasks/5`, our task code must verify that task 5 belongs to that user. Requiring sign-in alone would not establish ownership.

# CSRF

## what CSRF token is for?
The problem CSRF solves: your browser sends a site’s session cookie automatically. Suppose you are signed in to a website, then visit a malicious website. That second website may be able to make your browser send a request to the first website. The first website sees your cookie and could mistake the request for something you intended to do.

CSRF token is an extra thing belongs to the brower's session to prevent the reqeust from malicious webtsite sent on behalf of us. The real app obtained that from the backend and put it into requests that change things. The backend asks: “I see your session cookie. Did this request also include the token I expected?” If the token is missing, it rejects the change. The cookie says which session this is; the CSRF token helps check whether this change came through the intended app flow or some malicious website.

## When does the csrf protection is turened on?
In your app, the CSRF protection is turned on  when you added Spring Security and started using its `SecurityFilterChain`. Spring Security enables CSRF protection by default. With your SecurityFilterChain, CSRF protection is on by default unless you disable it.

For your Todo app:
- `GET /tasks` reads tasks, so no CSRF token is needed. It still requires sign-in.
- `POST /tasks` creates a task, so Spring requires a CSRF token in addition to sign-in session
- `POST /auth/login` changes the browser’s sign-in state, so Spring requires CSRF token there too. 

## why only request that change data needs a CSRF token but request does not change data does not require?
Because CSRF is about preventing an unwanted action, rather than proving that a request came from your React app.

Suppose a malicious site causes your signed-in browser to send a request to your Todo backend. The browser may attach your session cookie:
- GET /tasks: If GET only reads data, the request makes no change. The malicious site also cannot normally read the response because of the browser’s origin rules.
- DELETE /tasks/5: If allowed with just the cookie, it would delete your task without your intention. Requiring a CSRF token adds something the malicious site cannot supply.

## why the malicious site cannot read the token and add the token into the post request?
Your React app runs at http://localhost:5173. Its code can call your permitted backend endpoint, read the CSRF token from the response, and add it to POST /tasks. The malicious site runs at a different origin. It may be able to cause the browser to send a request with your Todo cookie, but it cannot normally read the token response intended for your app. Browser origin rules prevent its code from reading that response unless the backend allows its origin.

So the requests differ at the important point:
```markdown
Your app:       session cookie + correct CSRF token → accepted
Malicious site: session cookie + no correct token   → rejected
```

## Does the csrf get refreshed everytime a user relogin?
When you open the app again, the frontend can call `GET /auth/csrf` first. That gives it a token for the current session, whether the browser has kept an existing session or started a new one. It then sends that token with POST /auth/login.
After a successful login, once we add CSRF token clearing to your custom login, the frontend calls GET /auth/csrf again to get a token for later requests. The sequence is:
`open app → get current CSRF token → log in → get post-login CSRF token` (a second call to GET /auth/csrf is not required by the code you have today)

Yes—after each successful login, the usual Spring Security flow clears the old CSRF token. The frontend then gets a fresh token, for example with GET /auth/csrf, before its next POST, PATCH, PUT, or DELETE request. It does not need a new token for every request, and a failed login does not count as a successful login.

## Why replace the token after login? 
Login changes the session from anonymous to authenticated. Clearing the pre-login token means that a token obtained before that change cannot be reused to make requests as the signed-in user. Spring’s normal authentication flow clears it; a new token is generated when the client next asks for one. In our custom login, we still need to add that clearing step.

“Anonymous” means the server has a session for this visitor, but the session does not yet say who the visitor is. That session can already contain a CSRF token so the visitor can send the login POST.

After a successful login, your code saves a SecurityContext containing the authenticated user ID into the session. On later requests, Spring loads it and knows which user is making the request. That is what I mean by the session becoming authenticated. Your code also changes its JSESSIONID, but it remains the visitor’s continuing session.

We don’t strictly have to change the CSRF token for login to work—your current app demonstrates that. Spring’s normal login flow clears it as a security precaution at this change in access:

1. Before login: session has token T, but cannot access protected tasks.
2. After login: session can access that user’s protected tasks.
3. Clearing T ensures anyone who somehow learned the pre-login token cannot reuse it after the session gains that access. The client gets a new token for subsequent changes.

# Spring MVC vs CSRF token 
```markdown
1. Postman sends POST `/auth/login`.
2. Spring Security sees that POST needs a CSRF token. Because none was sent, it returns 403 and stops the request.
3. The request never reaches Spring MVC, so Spring MVC never checks whether a controller mapping exists
```

# Bean:
Tells Spring to call this method and manage the object it returns, so other Spring components can receive it through injection.

# error dispatch:
An error dispatch is when the server sends a request through its own processing steps again to produce an error response.
For example, if `POST /auth/register` fails, Spring may internally route that same HTTP request to /error to build the response. Your browser or Postman did not send a second request.
`RequestAttributeSecurityContextRepository` keeps the login information available during that internal error step. `HttpSessionSecurityContextRepository` handles later, separate requests.

# A server-side HTTP session is a place on the backend that holds data for one browser’s ongoing visit.
Think of it in two parts:
1. Server: Keeps a session, such as session ABC, containing data for that browser.
2. Browser: Keeps a cookie containing the session ID, such as JSESSIONID=ABC. It sends that cookie with later requests.

- After we implement login, `HttpSessionSecurityContextRepository` can save the user’s authentication information in session ABC. On the next request, Spring uses the cookie to find that session and recognize the logged-in user. The cookie is a key to find the session; it does not contain the password. docs.spring.io
In your app, AuthService.authenticate() currently checks the password, but we have not yet saved the login information to the session. That is the next coding step.

## what happens to in-memory session stored in badckend when backend stops?
With your current default, in-memory session setup, the sessions are lost when the backend stops. The browser or Postman might still send an old JSESSIONID, but the restarted server cannot find that session, so the user is not still logged in. Spring Boot does not persist servlet sessions between restarts by default.

# HttpSessionCsrfTokenRepository
The repository is an object that knows where CSRF tokens are stored. It is not a CSRF token.
Right now, Spring Security creates its own repository(`HttpSessionCsrfTokenRepository`) internally by default. It uses that repository to check the token on `POST /auth/login`. But your custom login method also needs a repository(`HttpSessionCsrfTokenRepository`) so it can remove the token after login succeeds.

| Code | What it does |
|---|---|
| `@Bean CsrfTokenRepository ...` | Creates a repository object that Spring can give to other parts of our code. |
| `http.csrf(csrf -> csrf.csrfTokenRepository(csrfTokenRepository))` | Tells Spring Security’s CSRF checker to use that object. |

Then the login controller can receive that same object and use it to clear the token. The flow is:
1. The repository stores token A in this visitor’s session.
2. Spring’s CSRF checker( the checker is made internally in Sping Security by default not made by us manually) uses the repository to verify token A on login.
3. Login succeeds. Our controller uses the repository to remove token A.
4. A later GET /auth/csrf causes a new underlying token to be stored.

# login/authentication flow
Session S1: the server’s session before login
Cookie C1: JSESSIONID identifying S1
Token A: the CSRF token associated with S1 before login
Cookie C2: the new JSESSIONID after successful login
Token B: the CSRF token obtained after login

## First visit: the browser has no session cookie
1. React starts running in the browser at http://localhost:5173.
2. React calls fetch("http://localhost:8080/auth/csrf", { credentials: "include" }). We still need to write this startup call in React. Opening the page does not call /auth/csrf automatically.
3. The browser checks its cookies for localhost. On this first visit, the browser has no JSESSIONID, so the browser sends the `GET /auth/csrf` request without that cookie.
4. Spring Security generates a token and creates a new HTTP session to store the expected token. Spring’s session-based CSRF repository stores the expected token in the HTTP session.
5. The backend returns the token information in the response body and sends cookie C1 through a Set-Cookie response header.
6. The browser stores C1. React reads the token from the response body and stores the value as Token A. React does not read C1 or copy C1 into a request header. credentials: "include" allows the browser to accept the cookie and send the cookie on later cross-origin requests. MDN
At this point, S1 is an anonymous session. The user has a session and a CSRF token, but the user is not logged in.

## Login
7. The user enters an email and password and clicks Login.
8. React calls POST /auth/login. React supplies the JSON email and password, adds Token A in the X-CSRF-TOKEN header, and sets credentials: "include" ().
9. The browser attaches cookie C1 to the login request. The browser attaches C1 because of credentials: "include"; React does not construct the Cookie header.
10. Spring Security uses C1 to find S1 and checks the submitted CSRF token against the expected token stored in S1.
11. Your login code checks the email and password. If the credentials are valid, your login code records the authenticated user in the security context, saves that context for later requests, and changes the session ID. The response provides cookie C2, which identifies the session under its new ID.
12. The browser stores C2. Subsequent requests use C2. React should stop using Token A if your login code has also performed the CSRF-clearing step we discussed. Changing the session ID alone does not mean React has already received a new CSRF token.
13. React calls GET /auth/csrf again with credentials: "include".
14. The browser attaches C2. Spring Security finds the now-authenticated session and supplies a CSRF token for that session. React stores the returned value as Token B. This is the step where the frontend obtains the post-login token; login itself did not hand Token B to React. Spring recommends retrieving a token after authentication for this API style. docs.spring.io
15. React calls GET /tasks with credentials: "include". The browser attaches C2. Spring Security finds the authenticated user through the session. The task controller returns tasks, and React displays them. GET /tasks does not require a CSRF header.

## Returning visit: the browser already has a valid logged-in session
1. React starts and calls `GET /auth/csrf` with credentials: "include".
2. The browser sends its existing cookie that contains JSESSIONID.
3. Spring Security finds the existing authenticated session and provides a CSRF token for that session.
4. React stores the returned token.
5. React calls `GET /tasks` with credentials: "include".
6. The backend accepts the authenticated session and returns the user’s tasks. The user does not need to log in again.
If the session has expired or the backend has lost the session, the protected GET /tasks request is rejected. React should then show the login UI.
If the session has expired or the backend has lost the session, the protected GET /tasks request is rejected. React should then show the login UI.



