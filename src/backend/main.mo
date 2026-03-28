import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // State and access control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var nextArticleId = 1;

  public type Category = {
    #Politics;
    #Sports;
    #Entertainment;
    #Technology;
    #Video;
  };

  module Category {
    public func toText(cat : Category) : Text {
      switch (cat) {
        case (#Politics) { "Politics" };
        case (#Sports) { "Sports" };
        case (#Entertainment) { "Entertainment" };
        case (#Technology) { "Technology" };
        case (#Video) { "Video" };
      };
    };
    public func compare(cat1 : Category, cat2 : Category) : Order.Order {
      toText(cat1).compare(toText(cat2));
    };
  };

  public type Article = {
    id : Nat;
    title : Text;
    category : Category;
    excerpt : Text;
    imageUrl : Text;
    author : Text;
    timestamp : Time.Time;
    isBreaking : Bool;
    isFeatured : Bool;
    videoUrl : ?Text;
    videoDuration : ?Nat;
  };

  module Article {
    public func compareByTimestamp(a1 : Article, a2 : Article) : Order.Order {
      Int.compare(a2.timestamp, a1.timestamp);
    };
  };

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Seed Data - Indian news in Hindi
  let seedArticles = [
    {
      id = 1;
      title = "लोकसभा चुनाव 2024: भाजपा की ऐतिहासिक जीत";
      category = #Politics;
      excerpt = "भारतीय जनता पार्टी ने लोकसभा चुनाव में शानदार प्रदर्शन करते हुए बहुमत हासिल किया है...";
      imageUrl = "";
      author = "राजेश शर्मा";
      timestamp = 1718251857705823000;
      isBreaking = true;
      isFeatured = true;
      videoUrl = null;
      videoDuration = null;
    },
    {
      id = 2;
      title = "भारत बनाम ऑस्ट्रेलिया: टीम इंडिया की धमाकेदार जीत";
      category = #Sports;
      excerpt = "भारतीय क्रिकेट टीम ने ऑस्ट्रेलिया के खिलाफ टेस्ट सीरीज में शानदार प्रदर्शन किया...";
      imageUrl = "";
      author = "अमित कुमार";
      timestamp = 1718251857705823000;
      isBreaking = false;
      isFeatured = true;
      videoUrl = null;
      videoDuration = null;
    },
    {
      id = 3;
      title = "बॉलीवुड की नई फिल्म 'दिल की बात' ने बॉक्स ऑफिस पर तोड़े रिकॉर्ड";
      category = #Entertainment;
      excerpt = "शाहरुख खान की नई फिल्म 'दिल की बात' ने रिलीज के पहले सप्ताह में 200 करोड़ की कमाई की...";
      imageUrl = "";
      author = "प्रिया सिंह";
      timestamp = 1718251857705823000;
      isBreaking = false;
      isFeatured = false;
      videoUrl = null;
      videoDuration = null;
    },
    {
      id = 4;
      title = "भारत में 6G तकनीक का परीक्षण शुरू, 2030 तक होगी लॉन्च";
      category = #Technology;
      excerpt = "भारत सरकार और प्रमुख टेलीकॉम कंपनियों ने मिलकर 6G नेटवर्क का परीक्षण शुरू किया...";
      imageUrl = "";
      author = "विकास मेहता";
      timestamp = 1718251857705823000;
      isBreaking = true;
      isFeatured = true;
      videoUrl = null;
      videoDuration = null;
    },
    {
      id = 5;
      title = "दिल्ली में बजट सत्र: विपक्ष का जोरदार हंगामा";
      category = #Politics;
      excerpt = "संसद के बजट सत्र में विपक्षी दलों ने महंगाई और बेरोजगारी के मुद्दे पर सरकार को घेरा...";
      imageUrl = "";
      author = "सुनीता पांडे";
      timestamp = 1718251857705823000;
      isBreaking = false;
      isFeatured = false;
      videoUrl = null;
      videoDuration = null;
    },
    {
      id = 6;
      title = "मुंबई में भारी बारिश, कई इलाकों में जलभराव";
      category = #Video;
      excerpt = "मुंबई में मानसून की भारी बारिश के कारण कई इलाकों में जलभराव की स्थिति बनी हुई है...";
      imageUrl = "";
      author = "राजेश शर्मा";
      timestamp = 1718251857705823000;
      isBreaking = true;
      isFeatured = false;
      videoUrl = ?("https://example.com/videos/mumbai-rain.mp4");
      videoDuration = ?120;
    },
    {
      id = 7;
      title = "भारत की GDP वृद्धि दर 8.4% रही, अर्थव्यवस्था मजबूत";
      category = #Politics;
      excerpt = "भारतीय अर्थव्यवस्था में तेज वृद्धि जारी है और GDP दर 8.4% पर पहुंच गई है...";
      imageUrl = "";
      author = "अमित कुमार";
      timestamp = 1718251857705823000;
      isBreaking = false;
      isFeatured = true;
      videoUrl = null;
      videoDuration = null;
    },
    {
      id = 8;
      title = "नीरज चोपड़ा ने विश्व एथलेटिक्स चैंपियनशिप में जीता स्वर्ण";
      category = #Sports;
      excerpt = "भारत के स्टार जैवलिन थ्रोअर नीरज चोपड़ा ने विश्व चैंपियनशिप में शानदार प्रदर्शन किया...";
      imageUrl = "";
      author = "प्रिया सिंह";
      timestamp = 1718251857705823000;
      isBreaking = true;
      isFeatured = false;
      videoUrl = null;
      videoDuration = null;
    },
    {
      id = 9;
      title = "OTT प्लेटफॉर्म पर नई वेब सीरीज 'दिल्ली क्राइम 3' रिलीज";
      category = #Entertainment;
      excerpt = "नेटफ्लिक्स पर 'दिल्ली क्राइम' की तीसरी सीजन रिलीज हो गई है, दर्शकों में भारी उत्साह है...";
      imageUrl = "";
      author = "विकास मेहता";
      timestamp = 1718251857705823000;
      isBreaking = false;
      isFeatured = true;
      videoUrl = null;
      videoDuration = null;
    },
    {
      id = 10;
      title = "भारत में इलेक्ट्रिक वाहनों की बिक्री में 40% की वृद्धि";
      category = #Technology;
      excerpt = "भारत में इलेक्ट्रिक वाहनों की मांग तेजी से बढ़ रही है और इस साल बिक्री में 40% की वृद्धि दर्ज की गई...";
      imageUrl = "";
      author = "सुनीता पांडे";
      timestamp = 1718251857705823000;
      isBreaking = false;
      isFeatured = false;
      videoUrl = null;
      videoDuration = null;
    },
  ];

  let articles = Map.fromIter<Nat, Article>(
    seedArticles.values().enumerate().map(
      func(i, a) {
        (i + 1, a);
      }
    )
  );

  // Get article by id (public read access)
  public query func getArticle(id : Nat) : async Article {
    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?article) { article };
    };
  };

  // List all articles (public read access)
  public query func getAllArticles() : async [Article] {
    articles.values().toArray().sort(Article.compareByTimestamp);
  };

  // Get articles by category (public read access)
  public query func getArticlesByCategory(category : Category) : async [Article] {
    articles.values().toArray().filter(
      func(a) { a.category == category }
    );
  };

  // Get featured articles (public read access)
  public query func getFeaturedArticles() : async [Article] {
    articles.values().toArray().filter(
      func(a) { a.isFeatured }
    );
  };

  // Get breaking news articles (public read access)
  public query func getBreakingNews() : async [Article] {
    articles.values().toArray().filter(
      func(a) { a.isBreaking }
    );
  };

  // Get video news articles (public read access)
  public query func getVideoNews() : async [Article] {
    articles.values().toArray().filter(
      func(a) { a.category == #Video }
    );
  };

  // Add article (admin only)
  public shared ({ caller }) func addArticle(article : Article) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add articles");
    };
    let id = nextArticleId;
    nextArticleId += 1;
    let newArticle : Article = {
      article with
      id;
      timestamp = Time.now();
    };
    articles.add(id, newArticle);
    id;
  };

  // Update article (admin only)
  public shared ({ caller }) func updateArticle(article : Article) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update articles");
    };
    if (not articles.containsKey(article.id)) {
      Runtime.trap("Article not found");
    };
    let updatedArticle : Article = {
      article with
      timestamp = Time.now();
    };
    articles.add(article.id, updatedArticle);
  };

  // Delete article (admin only)
  public shared ({ caller }) func deleteArticle(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete articles");
    };
    if (not articles.containsKey(id)) {
      Runtime.trap("Article not found");
    };
    articles.remove(id);
  };
};
