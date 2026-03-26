import Map "mo:core/Map";
import Array "mo:core/Array";
import Blob "mo:core/Blob";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Int "mo:core/Int";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Niches
  type Niche = {
    name : Text;
    description : Text;
    category : Text;
    viralScore : Float;
    videoCount : Nat;
    viewCount : Nat;
    clickCount : Nat;
  };

  module Niche {
    public func compare(n1 : Niche, n2 : Niche) : Order.Order {
      Text.compare(n1.name, n2.name);
    };
  };

  let niches = Map.empty<Text, Niche>();

  // Platform Stats
  type PlatformStats = {
    totalVideos : Nat;
    totalChannels : Nat;
    totalViews : Nat;
  };

  var stats : PlatformStats = {
    totalVideos = 0;
    totalChannels = 0;
    totalViews = 0;
  };

  // Waitlist Signups
  type Signup = {
    email : Text;
    timestamp : Int;
  };

  module Signup {
    public func compare(signup1 : Signup, signup2 : Signup) : Order.Order {
      Text.compare(signup1.email, signup2.email);
    };
  };

  let waitlist = Map.empty<Text, Signup>();
  func compareByTimestamp(a : Signup, b : Signup) : Order.Order {
    Int.compare(Int.abs(a.timestamp), Int.abs(b.timestamp));
  };

  // Mixins
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profiles (required by frontend)
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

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

  // User Accounts (dashboard data)
  type Account = {
    user : Principal;
    niches : [Text];
    scheduledPosts : Nat;
    viewsDelivered : Nat;
  };

  module Account {
    public func compare(acc1 : Account, acc2 : Account) : Order.Order {
      Principal.compare(acc1.user, acc2.user);
    };
  };

  let accounts = Map.empty<Principal, Account>();

  // Public endpoints (no auth required)
  public query func getAllNiches() : async [Niche] {
    niches.values().toArray().sort();
  };

  public query func getPlatformStats() : async PlatformStats {
    stats;
  };

  public shared func recordSignup(email : Text) : async Bool {
    if (waitlist.containsKey(email)) {
      return false;
    };

    let signup : Signup = {
      email;
      timestamp = Time.now();
    };
    waitlist.add(email, signup);
    true;
  };

  public query func getWaitlistCount() : async Nat {
    waitlist.size();
  };

  // Admin-only endpoints
  public shared ({ caller }) func addNiche(niche : Niche) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can add niches");
    };
    niches.add(niche.name, niche);
  };

  public shared ({ caller }) func updateNiche(niche : Niche) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update niches");
    };

    if (not niches.containsKey(niche.name)) {
      Runtime.trap("Niche does not exist");
    };
    niches.add(niche.name, niche);
  };

  public query ({ caller }) func getWaitlist() : async ?[Signup] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view waitlist");
    };
    ?waitlist.values().toArray().sort(compareByTimestamp);
  };

  // User-only endpoints (dashboard data)
  public query ({ caller }) func getCallerAccount() : async ?Account {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access account data");
    };
    accounts.get(caller);
  };

  public query ({ caller }) func getAccount(user : Principal) : async ?Account {
    if (
      caller != user and
      not AccessControl.isAdmin(accessControlState, caller)
    ) {
      Runtime.trap("Unauthorized: Can only view your own account or be an admin");
    };
    accounts.get(user);
  };

  public shared ({ caller }) func saveAccount(account : Account) : async () {
    if (
      caller != account.user and
      not AccessControl.isAdmin(accessControlState, caller)
    ) {
      Runtime.trap("Unauthorized: Can only save your own account or be an admin");
    };
    accounts.add(account.user, account);
  };
};
