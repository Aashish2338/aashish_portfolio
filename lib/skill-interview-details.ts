export type SkillInterviewDetails = {
  definition: string;
  example: string;
  interviewFocus: string;
};

export const skillInterviewDetails: Record<string, SkillInterviewDetails> = {
  Kotlin: {
    definition: "A statically typed language designed for concise, interoperable application development. It adds null-safety features and coroutine support, and works smoothly with Java code in Android and backend projects.",
    example: "In a pickup app, a data class stores pickup details while a sealed state distinguishes loading, loaded, and failed screens.",
    interviewFocus: "Explain null safety, data classes, coroutines, and Java interoperability.",
  },
  Java: {
    definition: "An object-oriented language widely used for backend and Android applications. Its virtual machine, mature libraries, and static type system support portable programs and large codebases.",
    example: "A Java order endpoint checks that a request has a customer ID before creating the order and returning its ID.",
    interviewFocus: "Compare interfaces and abstract classes; explain collections and exceptions.",
  },
  "Spring-Boot": {
    definition: "A Java framework that simplifies creating stand-alone, production-ready services. It configures common infrastructure automatically and provides conventions for APIs, security, and data access.",
    example: "A shop app exposes GET /orders/42; the controller asks a service for the order and returns a JSON response.",
    interviewFocus: "Describe dependency injection, auto-configuration, and request validation.",
  },
  Hibernate: {
    definition: "An ORM that maps Java objects to relational database tables. It manages entity persistence and relationships, while translating many object queries into SQL.",
    example: "Save one Order object and its OrderItem objects; Hibernate writes the related rows without hand-written insert statements.",
    interviewFocus: "Discuss lazy loading, N+1 queries, and transaction boundaries.",
  },
  JPA: {
    definition: "A Java specification for persistence and object-relational mapping. It defines entity, query, and relationship APIs so application code can use different persistence providers.",
    example: "Mark Order as an entity, then use a repository query to find all orders belonging to one customer.",
    interviewFocus: "Distinguish the JPA specification from Hibernate, one implementation.",
  },
  JavaScript: {
    definition: "A dynamic language used for interactive web and server applications. Its event loop and asynchronous APIs support responsive interfaces and I/O-heavy services.",
    example: "A page requests the latest orders from an API and renders each order after the response arrives.",
    interviewFocus: "Explain closures, promises, the event loop, and async/await.",
  },
  NextJS: {
    definition: "A React framework for routed web applications with server-side capabilities. It supports server rendering, static output, and client interactivity within one application.",
    example: "A product page loads product details on the server so visitors see useful content before client-side interactions start.",
    interviewFocus: "Compare server and client components, rendering, and data fetching.",
  },
  NodeJS: {
    definition: "A JavaScript runtime for building server-side and command-line applications. Its event-driven, non-blocking I/O model is suited to network services and tooling.",
    example: "A Node server answers a health-check request while other requests continue waiting for database or network I/O.",
    interviewFocus: "Explain the event loop and when CPU-heavy work needs worker threads.",
  },
  TypeScript: {
    definition: "JavaScript with a static type system checked during development. It adds interfaces, generics, and type inference, then emits JavaScript for execution.",
    example: "An order screen handles either returned order data or an error message, and TypeScript checks both cases before rendering.",
    interviewFocus: "Explain generics, union types, narrowing, and compile-time versus runtime checks.",
  },
  "Jetpack Compose": {
    definition: "Android's declarative UI toolkit for building interfaces with Kotlin. Composable functions describe UI from state, and Compose updates the screen when that state changes.",
    example: "A pickup card shows the current status; tapping Confirm changes the state and Compose redraws the card.",
    interviewFocus: "Explain recomposition, state hoisting, stability, and side effects.",
  },
  XML: {
    definition: "A markup format used for Android layouts and structured configuration. Named elements and attributes describe view hierarchies, resources, and data in a platform-readable format.",
    example: "An Android XML layout places a customer name, phone number, and Save button on a form screen.",
    interviewFocus: "Discuss view inflation, resource qualifiers, and view binding.",
  },
  "Android SDK": {
    definition: "The platform APIs and tools used to develop and package Android apps. It includes build tools, emulator support, libraries, and APIs for device capabilities.",
    example: "Before showing a courier's location, the app asks Android for location permission and handles either answer.",
    interviewFocus: "Explain API-level compatibility, permissions, and lifecycle constraints.",
  },
  "Material Design 3": {
    definition: "Google's design system for consistent, accessible interface patterns. It provides reusable components, color and type guidance, and theming for adaptive user experiences.",
    example: "Use the same themed buttons, text styles, and colors on login, order, and settings screens.",
    interviewFocus: "Describe theming, accessibility, and adapting layouts to screen sizes.",
  },
  "Android Architecture Components": {
    definition: "AndroidX libraries that provide lifecycle-aware building blocks for app architecture and data handling. ViewModels retain UI state across configuration changes, while lifecycle-aware APIs help observe data safely and keep work aligned with the screen.",
    example: "An order screen observes pickup data through a ViewModel; rotating the phone keeps its state without starting duplicate work.",
    interviewFocus: "Explain ViewModel lifetime, lifecycle collection, and saved state.",
  },
  "Android Jetpack": {
    definition: "A collection of Android libraries for common app development needs. Its components address navigation, persistence, lifecycle, background work, and UI while reducing compatibility boilerplate.",
    example: "A delivery app uses Room for offline orders, Navigation for screens, and Lifecycle APIs to collect updates safely.",
    interviewFocus: "Name the library you would choose for a problem and explain why.",
  },
  "Android Animations": {
    definition: "Motion effects that communicate state changes and transitions in Android UI. Animations can guide attention and make interactions feel continuous when they remain responsive and accessible.",
    example: "Tapping an order smoothly expands its card to reveal the pickup address and delivery notes.",
    interviewFocus: "Discuss animation performance, interruption, and accessibility.",
  },
  MVVM: {
    definition: "An architecture pattern separating UI, presentation state, and data operations. A ViewModel exposes state and handles UI actions, while repositories coordinate data sources.",
    example: "When orders load, the ViewModel reports loading first, then displays the orders or a retry message if the request fails.",
    interviewFocus: "Explain responsibilities, state ownership, and how you test each layer.",
  },
  "Clean Architecture": {
    definition: "An approach that keeps business rules independent of frameworks and UI. Dependencies point toward core policies, allowing outer layers such as databases and screens to change independently.",
    example: "The PlaceOrder rule depends on an order repository interface, so it works with either a test fake or a real database.",
    interviewFocus: "Discuss dependency direction and when extra abstraction is worthwhile.",
  },
  MVP: {
    definition: "An architecture pattern where a presenter coordinates a passive view and model. The presenter handles presentation logic through a view contract, which makes behavior easier to test.",
    example: "A login presenter checks the entered email and tells the view to show a clear message when it is invalid.",
    interviewFocus: "Compare presenter responsibilities and testability with MVVM.",
  },
  MVC: {
    definition: "An architecture pattern separating model, view, and controller responsibilities. The controller handles input, the model represents data and rules, and the view presents results.",
    example: "A request for an order reaches the controller, which gets order data from the model and returns the order page.",
    interviewFocus: "Explain how MVC is implemented in the framework you have used.",
  },
  "Unidirectional Data Flow(UDF)": {
    definition: "A state pattern where user actions update state, which then updates the UI. A single direction for events and state makes screen behavior easier to trace and test.",
    example: "Selecting the 'Open' filter sends an action; the reducer updates the filter state and the list shows only open orders.",
    interviewFocus: "Explain predictable state changes, event handling, and one-way updates.",
  },
  "Modular Architecture": {
    definition: "A design that divides an application into focused, independently managed modules. Clear module APIs reduce coupling, enable parallel development, and help control build complexity.",
    example: "The orders feature depends on shared domain rules, while database details stay in a separate data module.",
    interviewFocus: "Discuss module boundaries, dependency rules, and build-time tradeoffs.",
  },
  Coroutines: {
    definition: "Kotlin tools for asynchronous work with structured concurrency. Suspending functions and coroutine scopes make cancellation, lifecycle ownership, and concurrent tasks easier to manage.",
    example: "Load a courier's profile and assigned pickups at the same time, then cancel both requests when the screen is cleared.",
    interviewFocus: "Explain cancellation, dispatchers, structured concurrency, and error handling.",
  },
  Flow: {
    definition: "A Kotlin API for asynchronously emitting and transforming streams of values. Operators compose work, while collection starts a flow and cancellation follows its coroutine scope.",
    example: "When an order changes in Room, a Flow emits the updated list and the screen refreshes automatically.",
    interviewFocus: "Compare StateFlow and SharedFlow; explain cold flows and cancellation.",
  },
  Retrofit: {
    definition: "A type-safe HTTP client for connecting Android or Java apps to APIs. Annotated interfaces describe requests, and converters map response bodies into application types.",
    example: "An Android app calls GET /orders/42 through a typed interface and receives an Order object.",
    interviewFocus: "Discuss converters, interceptors, errors, and coroutine integration.",
  },
  Ktor: {
    definition: "A Kotlin framework for asynchronous HTTP clients and server applications. Installable plugins provide serialization, authentication, logging, and other configurable network features.",
    example: "A Kotlin client requests /orders/42, converts the JSON response into an Order, and logs the request for debugging.",
    interviewFocus: "Explain plugins, serialization, and how you handle network failures.",
  },
  Room: {
    definition: "An Android persistence library that provides a typed layer over SQLite. Entities, DAOs, and compile-time query checks help applications store and observe local data safely.",
    example: "Save downloaded pickup jobs in Room so a courier can still see assigned work with no network connection.",
    interviewFocus: "Discuss entities, DAOs, migrations, transactions, and observable queries.",
  },
  Navigation: {
    definition: "Tools and patterns for defining destinations and moving between app screens. A navigation graph manages routes and back-stack changes, with support for arguments and deep links.",
    example: "From a filtered order list, tapping order 42 opens its detail screen; pressing Back returns to the same list and filter.",
    interviewFocus: "Explain back-stack behavior, deep links, and argument handling.",
  },
  Paging: {
    definition: "A library for loading large datasets incrementally instead of all at once. It coordinates page requests, loading states, retries, and caching as users browse results.",
    example: "Load 20 orders first, then request the next 20 only when the user scrolls near the bottom.",
    interviewFocus: "Discuss load states, retries, caching, and refresh behavior.",
  },
  "Jetpack DataStore": {
    definition: "An asynchronous Android API for storing preferences or typed app data. It exposes updates as Flow and uses coroutine-based reads and writes instead of blocking calls.",
    example: "Save the user's dark-mode choice as a small preference, read it when the app starts, and apply it consistently across screens.",
    interviewFocus: "Compare DataStore with SharedPreferences and with a relational database.",
  },
  "Jetpack Compose Paging 3": {
    definition: "Integration for presenting Paging data in Jetpack Compose lists. Lazy paging items load content on demand and expose states for loading, refresh, errors, and retries.",
    example: "An order list displays the first page, adds more rows while scrolling, and offers Retry if loading fails.",
    interviewFocus: "Explain load-state UI and how list keys support stable rendering.",
  },
  Hilt: {
    definition: "An Android-focused dependency-injection library built on Dagger. Generated components and Android lifecycle integrations provide dependencies at appropriate app and screen scopes.",
    example: "Hilt creates the order repository and supplies it to the ViewModel that loads a screen's orders.",
    interviewFocus: "Explain components, scopes, bindings, and ViewModel injection.",
  },
  Dagger: {
    definition: "A compile-time dependency-injection framework for Java and Kotlin. It generates object graphs from declared bindings and reports many missing dependencies during compilation.",
    example: "Dagger wires an API client into an order repository, then makes that repository available to the app.",
    interviewFocus: "Discuss bindings, component scopes, and compile-time graph validation.",
  },
  "Koin(Kapt)": {
    definition: "Koin dependency injection configured with Kotlin annotation processing for code generation. Kapt runs annotation processors through Kotlin builds to generate or validate dependency wiring.",
    example: "Register one order repository in Koin and inject it wherever a screen's ViewModel needs it.",
    interviewFocus: "Explain Kapt's role and compare runtime resolution with compile-time DI.",
  },
  "Koin(KSP)": {
    definition: "Koin dependency injection configured with Kotlin Symbol Processing. KSP processors inspect Kotlin symbols to generate dependency wiring without relying on Java stubs.",
    example: "Annotate the order module; KSP generates its dependency wiring at build time, and Koin injects the repository into the ViewModel.",
    interviewFocus: "Explain KSP's processing model and its build-time advantages over Kapt.",
  },
  "Manual DI": {
    definition: "Supplying dependencies directly without a dependency-injection framework. Constructors or an application container create and pass required objects, keeping dependencies explicit.",
    example: "An application container creates one API client, passes it to the order repository, and supplies that repository to the ViewModel.",
    interviewFocus: "Explain object lifetime, test substitution, and when a framework is unnecessary.",
  },
  Analytics: {
    definition: "Firebase tooling for measuring app usage and user events. Carefully chosen events and parameters help teams understand product flows without collecting unnecessary personal data.",
    example: "Record that checkout started and how many items were in the cart, without sending names or payment details.",
    interviewFocus: "Discuss meaningful event design, consent, privacy, and data quality.",
  },
  Crashlytics: {
    definition: "Firebase crash reporting for detecting and diagnosing app failures. It groups crash reports and stack traces so teams can prioritize issues affecting real users.",
    example: "If checkout crashes, Crashlytics groups the stack trace so the team can find and fix the failing code path.",
    interviewFocus: "Explain how you prioritize crashes and avoid logging sensitive data.",
  },
  "Push Notification": {
    definition: "A server-delivered message that can reach a device outside an active app session. Apps handle permissions, delivery tokens, notification display, and navigation from a message.",
    example: "When a pickup is assigned, the courier receives a notification that opens the matching pickup when tapped.",
    interviewFocus: "Discuss permissions, token lifecycle, delivery handling, and deep links.",
  },
  Auth: {
    definition: "Firebase Authentication services for verifying users and managing sign-in. It supports identity providers and issues user credentials that backend rules can use for access control.",
    example: "A courier signs in with email; database rules then limit the app to that courier's assigned pickups.",
    interviewFocus: "Explain token handling, authorization boundaries, and sign-out behavior.",
  },
  FCM: {
    definition: "Firebase Cloud Messaging for sending notification and data messages to devices. A backend targets registration tokens or topics, while the app handles delivery and token changes.",
    example: "After an order is assigned, the server sends an FCM message to the courier's current device token.",
    interviewFocus: "Discuss token refresh, notification channels, and background delivery limits.",
  },
  Storage: {
    definition: "Firebase Cloud Storage for storing and retrieving user files. Security rules control access, and upload tasks support progress tracking for large media.",
    example: "Upload a pickup photo to cloud storage and save its download reference with the pickup record.",
    interviewFocus: "Explain access rules, upload failures, file limits, and signed access.",
  },
  Firestore: {
    definition: "A cloud-hosted NoSQL document database with query and synchronization features. Collections contain documents, and security rules and indexes govern safe, efficient access.",
    example: "Store each order as a document and query the signed-in courier's orders where status is 'open'.",
    interviewFocus: "Discuss document modeling, indexes, security rules, and read costs.",
  },
  "Realtime Database": {
    definition: "A cloud-hosted JSON database that synchronizes updates to connected clients. Its tree-shaped data and listeners support live updates, with access enforced by security rules.",
    example: "Write a courier's latest coordinates so a supervisor's tracking screen updates without refreshing.",
    interviewFocus: "Explain data structure, security rules, offline behavior, and scaling limits.",
  },
  Git: {
    definition: "A distributed version-control system for tracking and coordinating code changes. Commits record snapshots, and branches let developers work independently before merging.",
    example: "Create a branch for order search, commit the change, and merge it after review without losing the main branch history.",
    interviewFocus: "Explain merge versus rebase and how you resolve a conflict safely.",
  },
  GitHub: {
    definition: "A platform for hosting Git repositories and collaborating on software. Pull requests, code review, issue tracking, and Actions support a shared delivery workflow.",
    example: "Open a pull request for a bug fix; teammates review it and GitHub Actions runs the tests before merge.",
    interviewFocus: "Discuss branch protection, code review, and automated workflows.",
  },
  Bitbucket: {
    definition: "A platform for hosted Git repositories and team software collaboration. Pull requests and Pipelines help teams review changes and automate build or deployment tasks.",
    example: "A developer opens a pull request and Bitbucket Pipelines runs the app tests before the change is approved.",
    interviewFocus: "Explain your repository workflow and how access is managed.",
  },
  Jira: {
    definition: "A project-tracking tool for organizing work, issues, and delivery progress. Teams use boards, workflows, and reports to plan tasks and communicate project status.",
    example: "Track order search as a Jira story, with separate tasks for the screen, API, and acceptance tests.",
    interviewFocus: "Describe how you estimate, communicate blockers, and keep work traceable.",
  },
  "CI/CD": {
    definition: "Automated practices for integrating, testing, and delivering software changes. Repeatable pipelines catch regressions early and can publish approved builds to target environments.",
    example: "Every pull request runs tests; after approval, the pipeline builds and publishes the app for release.",
    interviewFocus: "Explain pipeline stages, secrets handling, rollback, and release gates.",
  },
  ChatGPT: {
    definition: "A conversational AI assistant that can help with explanations and coding tasks. It generates responses from context, so important technical claims should be checked and tested.",
    example: "Paste a failing test and ask for likely causes, then confirm the suggestion by inspecting the code and rerunning the test.",
    interviewFocus: "Discuss verification, privacy, and how you avoid relying on unverified output.",
  },
  OpenAI: {
    definition: "An AI research and technology organization whose models can be accessed by APIs. Developers can build generation and analysis features while applying privacy and output checks.",
    example: "A support tool sends a customer's question through a server endpoint and returns a checked draft reply.",
    interviewFocus: "Explain prompt design, evaluation, privacy, and failure handling.",
  },
  Claude: {
    definition: "An AI assistant and model family developed by Anthropic. Its models process prompts and supplied context, so generated answers should be validated for accuracy and safety.",
    example: "Give Claude a long API guide and ask for a short summary, then verify the summary against the original requirements.",
    interviewFocus: "Discuss validation, context limits, and safe handling of sensitive inputs.",
  },
  Codex: {
    definition: "An AI coding agent for understanding and making software changes. It can inspect a repository and propose edits, but developers remain responsible for review and tests.",
    example: "Ask Codex to add a test for an empty order list, review its code changes, and run the test suite.",
    interviewFocus: "Explain how you review generated code, test behavior, and protect credentials.",
  },
  Gemini: {
    definition: "Google's family of generative AI models and assistant tools. APIs can process text and other supported inputs, with application-side validation for reliable results.",
    example: "A help desk labels each incoming message as billing, delivery, or other, then checks the model's label before routing it.",
    interviewFocus: "Discuss grounding, evaluation, privacy, and handling uncertain outputs.",
  },
  YouTube: {
    definition: "A video platform whose content can be embedded or played in an app. Integrations use an approved player or embed and must account for playback lifecycle and platform policies.",
    example: "An app embeds a training video, pauses it when the student leaves, and restores the saved playback position when they return.",
    interviewFocus: "Explain playback integration, lifecycle handling, and platform policies.",
  },
  ExoPlayer: {
    definition: "An extensible Android media player library now developed as AndroidX Media3. It supports playlists, streaming formats, track selection, and custom playback behavior.",
    example: "A lesson screen streams a video, shows playback controls, and releases the player when the screen closes.",
    interviewFocus: "Discuss player lifecycle, buffering, track selection, and error recovery.",
  },
  "Vimeo Player": {
    definition: "Vimeo's player integration for embedding and controlling hosted videos. Its API exposes playback events and controls for building video experiences around Vimeo content.",
    example: "An embedded Vimeo lesson pauses when the student navigates away and resumes from its saved playback position.",
    interviewFocus: "Explain SDK integration, privacy settings, and network/error handling.",
  },
  "Zoom Meeting": {
    definition: "Zoom SDK integration for adding video meeting capabilities to an application. The app initializes the SDK, handles permissions and credentials, and manages meeting lifecycle.",
    example: "A user taps Join, grants microphone access, and enters a meeting using a short-lived server-issued token.",
    interviewFocus: "Discuss meeting lifecycle, permissions, authentication, and cleanup.",
  },
  SQLite: {
    definition: "A lightweight relational database stored locally within an application. It runs without a separate database server and supports SQL transactions, indexes, and constraints.",
    example: "Save a partially completed pickup form on the phone so the courier can finish it without internet access.",
    interviewFocus: "Explain schema design, indexes, transactions, and migration strategy.",
  },
  MySQL: {
    definition: "A relational database management system that stores structured data in tables. SQL queries, indexes, constraints, and transactions support consistent application data.",
    example: "Create an order and all its item rows in one transaction so a failed item insert does not leave a partial order.",
    interviewFocus: "Discuss joins, indexes, isolation, and query-plan performance.",
  },
  PostgreSQL: {
    definition: "An extensible relational database with strong SQL and transaction support. It offers rich indexing, constraints, and data types for reliable, complex queries.",
    example: "Show one customer's newest orders quickly by filtering on customer ID and sorting by creation date.",
    interviewFocus: "Explain indexes, transactions, constraints, and when JSONB is useful.",
  },
  MongoDB: {
    definition: "A document database that stores records in flexible BSON documents. Document shape can evolve with an application, while indexes and schema choices guide query performance.",
    example: "Keep a product's name, price, and display options together in one document because the product page reads them together.",
    interviewFocus: "Discuss embedding versus references, indexes, and schema evolution.",
  },
  Firebase: {
    definition: "A Google app-development platform offering hosted backend and analytics services. Products such as Authentication, Firestore, and Storage provide managed capabilities for client apps.",
    example: "A signed-in courier reads assigned pickups from Firestore and uploads collection photos to Firebase Storage.",
    interviewFocus: "Explain which Firebase service you chose, its security rules, and its tradeoffs.",
  },
  "Google Maps SDK": {
    definition: "A toolkit for displaying and interacting with Google Maps in an app. It supports maps, markers, camera movement, and location features subject to permissions and API keys.",
    example: "Show nearby pickup points as map markers; tapping a marker opens that location's address and collection details.",
    interviewFocus: "Discuss API keys, permissions, lifecycle handling, and location privacy.",
  },
  "Payment Gateway": {
    definition: "A service that securely authorizes and processes electronic payments. The backend creates and verifies transactions, while sensitive payment credentials stay with the provider.",
    example: "The server creates a payment order, the customer pays through the provider, and the server verifies the signed result before confirming checkout.",
    interviewFocus: "Explain idempotency, verification, failure states, and why card data is not stored.",
  },
  "Rest API": {
    definition: "An HTTP API that exposes resources through consistent, stateless operations. Standard methods and status codes help clients create, retrieve, update, and delete resources.",
    example: "The app uses GET /orders/42 to display an order and PATCH /orders/42 to submit a status change.",
    interviewFocus: "Discuss HTTP methods, status codes, resource modeling, and authentication.",
  },
};

export const skillCodeExamples: Record<string, string> = {
  Kotlin: `data class Pickup(val id: Int, val address: String?)
sealed interface PickupState
data object Loading : PickupState`,
  Java: `record OrderRequest(Long customerId) {}
if (request.customerId() == null) throw new IllegalArgumentException();
return new OrderResponse(savedOrder.getId());`,
  "Spring-Boot": `@GetMapping("/users/{id}")
UserDto getUser(@PathVariable Long id) { return service.getUser(id); }`,
  Hibernate: `@Entity
class Order { @OneToMany(mappedBy = "order") List<OrderItem> items; }
orderRepository.save(order);`,
  JPA: `entityManager.createQuery(
    "select o from Order o where o.customer.id = :customerId", Order.class)
    .setParameter("customerId", customerId).getResultList();`,
  JavaScript: `const response = await fetch("/api/orders");
const orders = await response.json();
renderOrders(orders);`,
  NextJS: `export default async function Page() {
  const products = await getProducts();
  return <ProductList products={products} />;
}`,
  NodeJS: `createServer(async (req, res) => {
  if (req.url === "/health") {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("ok");
  }
}).listen(3000);`,
  TypeScript: `type Result<T> = { data: T } | { error: string };
if ("error" in result) showError(result.error);
else renderOrders(result.data);`,
  "Jetpack Compose": `@Composable
fun PickupCard(status: String, onConfirm: () -> Unit) {
  Button(onClick = onConfirm) { Text(status) }
}`,
  XML: `<TextView
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/title" />`,
  "Android SDK": `private val requestPermission =
    registerForActivityResult(RequestPermission()) { granted ->
        if (granted) startLocationUpdates()
    }`,
  "Material Design 3": `MaterialTheme(colorScheme = lightColorScheme()) {
    Scaffold { padding -> Content(Modifier.padding(padding)) }
}`,
  "Android Architecture Components": `val uiState by viewModel.uiState
    .collectAsStateWithLifecycle()`,
  "Android Jetpack": `dependencies {
    implementation(libs.androidx.lifecycle.viewmodel)
    implementation(libs.androidx.navigation.compose)
}`,
  "Android Animations": `var expanded by remember { mutableStateOf(false) }
Column(Modifier.animateContentSize().clickable { expanded = !expanded }) {
    if (expanded) Text("Pickup address and notes")
}`,
  MVVM: `data class OrderUiState(val loading: Boolean, val orders: List<Order>)
class OrdersViewModel : ViewModel() {
    val uiState: StateFlow<OrderUiState> = ordersFlow
}`,
  "Clean Architecture": `class GetUser(private val users: UserRepository) {
    suspend operator fun invoke(id: UserId) = users.find(id)
}`,
  MVP: `class LoginPresenter(private val view: LoginView) {
    fun submit(email: String) {
        if (!email.contains("@")) view.showError("Enter a valid email")
    }
}`,
  MVC: `app.get("/orders/:id", async (req, res) => {
    res.json(await orderController.find(req.params.id));
});`,
  "Unidirectional Data Flow(UDF)": `fun reduce(state: UiState, action: Action) =
    when (action) { is Action.Loaded -> state.copy(items = action.items) }`,
  "Modular Architecture": `include(":app", ":feature:catalog", ":core:data")
project(":feature:catalog").projectDir = file("features/catalog")`,
  Coroutines: `coroutineScope {
    val profile = async { repository.profile() }
    val settings = async { repository.settings() }
    render(profile.await(), settings.await())
}`,
  Flow: `orderDao.observeAll()
    .distinctUntilChanged()
    .collect { orders -> renderOrders(orders) }`,
  Retrofit: `interface OrderApi {
    @GET("orders/{id}") suspend fun getOrder(@Path("id") id: Long): Order
}`,
  Ktor: `val client = HttpClient {
    install(ContentNegotiation) { json() }
}
val order = client.get("/orders/42").body<Order>()`,
  Room: `@Dao interface PickupDao {
    @Query("SELECT * FROM pickups") fun observeAll(): Flow<List<Pickup>>
}`,
  Navigation: `NavHost(navController, startDestination = "orders") {
    composable("orders/{id}") { entry -> OrderScreen(entry.arguments?.getString("id")) }
}`,
  Paging: `val orders = Pager(PagingConfig(pageSize = 20)) {
    OrderPagingSource(api)
}.flow`,
  "Jetpack DataStore": `val themeFlow = dataStore.data.map { preferences ->
    preferences[THEME_KEY] ?: "system"
}`,
  "Jetpack Compose Paging 3": `val orders = orderFlow.collectAsLazyPagingItems()
LazyColumn { items(orders.itemCount) { index -> OrderRow(orders[index]) } }`,
  Hilt: `@HiltViewModel
class OrdersViewModel @Inject constructor(
    private val repository: OrderRepository
) : ViewModel()`,
  Dagger: `@Component(modules = [OrderModule::class])
interface AppComponent {
    fun orderService(): OrderService
}`,
  "Koin(Kapt)": `val appModule = module {
    single<UserRepository> { UserRepositoryImpl(get()) }
    viewModel { UsersViewModel(get()) }
}`,
  "Koin(KSP)": `@Module
@ComponentScan("com.example.data")
class DataModule`,
  "Manual DI": `class AppContainer {
    val api = OrderApi(client)
    val orders = OrderRepositoryImpl(api)
}`,
  Analytics: `firebaseAnalytics.logEvent("checkout_started") {
    param("item_count", cart.items.size.toLong())
}`,
  Crashlytics: `FirebaseCrashlytics.getInstance()
    .setCustomKey("screen", "checkout")
FirebaseCrashlytics.getInstance().recordException(error)`,
  "Push Notification": `FirebaseMessaging.getInstance().token
    .addOnSuccessListener { token -> api.registerDevice(token) }`,
  Auth: `FirebaseAuth.getInstance()
    .signInWithEmailAndPassword(email, password)`,
  FCM: `override fun onMessageReceived(message: RemoteMessage) {
    showNotification(message.notification?.body.orEmpty())
}`,
  Storage: `val ref = FirebaseStorage.getInstance().reference.child("avatars/$userId")
ref.putFile(imageUri).await()`,
  Firestore: `FirebaseFirestore.getInstance()
    .collection("orders").whereEqualTo("status", "open")`,
  "Realtime Database": `FirebaseDatabase.getInstance()
    .getReference("locations/$userId")
    .setValue(location)`,
  Git: `git switch -c feature/user-search
git add . && git commit -m "Add user search"`,
  GitHub: `name: CI
on: [pull_request]
jobs:
  test: { runs-on: ubuntu-latest, steps: [{ uses: actions/checkout@v4 }] }`,
  Bitbucket: `pipelines:
  pull-requests:
    "**": [{ step: { script: ["npm test"] } }]`,
  Jira: `project = APP AND status = "In Progress"
ORDER BY priority DESC`,
  "CI/CD": `steps:
  - run: npm ci
  - run: npm test
  - run: npm run build`,
  ChatGPT: `const prompt = "Explain this stack trace and suggest a regression test.";
const answer = await askAssistant(prompt);`,
  OpenAI: `const result = await client.responses.create({
  model: "gpt-4.1-mini", input: "Summarize this support request."
});`,
  Claude: `const result = await anthropic.messages.create({
  model: "claude-sonnet-4-5", max_tokens: 128,
  messages: [{ role: "user", content: "Summarize this report." }]
});`,
  Codex: `codex exec "Add a regression test for the null response case"`,
  Gemini: `const result = await ai.models.generateContent({
  model: "gemini-2.5-flash", contents: "Classify this support request."
});`,
  YouTube: `<iframe
    src="https://www.youtube.com/embed/VIDEO_ID"
    title="Lesson video"
    allow="accelerometer; autoplay; encrypted-media; picture-in-picture" />`,
  ExoPlayer: `val player = ExoPlayer.Builder(context).build()
player.setMediaItem(MediaItem.fromUri(videoUrl))
player.prepare()`,
  "Vimeo Player": `const player = new Vimeo.Player("video", { id: VIDEO_ID });
player.on("play", () => console.log("Playback started"));`,
  "Zoom Meeting": `const client = ZoomVideo.createClient();
await client.init("en-US", "Global", { patchJsMedia: true });
await client.join(topic, token, userName);`,
  SQLite: `CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
SELECT id, name FROM users WHERE id = ?;`,
  MySQL: `START TRANSACTION;
INSERT INTO orders (user_id, total) VALUES (?, ?);
COMMIT;`,
  PostgreSQL: `CREATE INDEX idx_orders_user_date ON orders (user_id, created_at DESC);
SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC;`,
  MongoDB: `db.products.createIndex({ category: 1 });
db.products.find({ category: "books" }).limit(20);`,
  Firebase: `const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);`,
  "Google Maps SDK": `GoogleMap {
    Marker(state = MarkerState(position = pickupLocation),
        title = "Pickup")
}`,
  "Payment Gateway": `const order = await server.createPaymentOrder(cart);
const result = await gateway.checkout(order);
await server.verifyPayment(order.id, result.signature);`,
  "Rest API": `curl -X GET "https://api.example.com/orders/42" \\
  -H "Authorization: Bearer $TOKEN"`,
};
