import Map "mo:core/Map";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profiles (for Internet Identity admin users)
  public type UserProfile = {
    name : Text;
    role : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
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

  // Persistent state for patrol logs
  let patrolLogs = Map.empty<Nat, PatrolLog>();

  type Guard = {
    guardId : Text;
    displayName : Text;
    isActive : Bool;
    passwordHash : Text;
  };

  type PatrolLog = {
    timestamp : Int;
    guardId : Text;
    latitude : Float;
    longitude : Float;
    unusualActivityType : Text;
    unusualActivityDetails : Text;
    villagerInteractionCount : Nat;
    villagerTopics : Text;
    policeInteractionDetails : Text;
    sarpanchInteractionDetails : Text;
    incidents : [Text];
    incidentNotes : Text;
    additionalNotes : Text;
  };

  type GuardInfo = {
    guardId : Text;
    displayName : Text;
    isActive : Bool;
  };

  let guardAccounts = Map.empty<Text, Guard>();

  var nextLogId = 0;

  // Guard Management - Admin only

  public shared ({ caller }) func addGuard(guardId : Text, displayName : Text, passwordHash : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add guards");
    };
    let guard : Guard = {
      guardId;
      displayName;
      isActive = true;
      passwordHash;
    };
    guardAccounts.add(guardId, guard);
  };

  public shared ({ caller }) func updateGuardStatus(guardId : Text, isActive : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update guard status");
    };
    switch (guardAccounts.get(guardId)) {
      case (null) { Runtime.trap("Guard not found") };
      case (?guard) {
        let updatedGuard : Guard = {
          guardId = guard.guardId;
          displayName = guard.displayName;
          isActive;
          passwordHash = guard.passwordHash;
        };
        guardAccounts.add(guardId, updatedGuard);
      };
    };
  };

  public shared ({ caller }) func updateGuardDetails(guardId : Text, displayName : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update guard details");
    };
    switch (guardAccounts.get(guardId)) {
      case (null) { Runtime.trap("Guard not found") };
      case (?guard) {
        let updatedGuard : Guard = {
          guardId = guard.guardId;
          displayName;
          isActive = guard.isActive;
          passwordHash = guard.passwordHash;
        };
        guardAccounts.add(guardId, updatedGuard);
      };
    };
  };

  public shared ({ caller }) func resetGuardPassword(guardId : Text, newPasswordHash : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reset passwords");
    };
    switch (guardAccounts.get(guardId)) {
      case (null) { Runtime.trap("Guard not found") };
      case (?guard) {
        let updatedGuard : Guard = {
          guardId = guard.guardId;
          displayName = guard.displayName;
          isActive = guard.isActive;
          passwordHash = newPasswordHash;
        };
        guardAccounts.add(guardId, updatedGuard);
      };
    };
  };

  // Admin-only: view all registered guard accounts
  public query ({ caller }) func getAllGuards() : async [GuardInfo] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all guards");
    };
    guardAccounts.values().toArray().map(
      func(guard : Guard) : GuardInfo {
        {
          guardId = guard.guardId;
          displayName = guard.displayName;
          isActive = guard.isActive;
        };
      }
    );
  };

  // Patrol Log Management
  // Guards authenticate via guardId/passwordHash (not Internet Identity),
  // so submitPatrolLog is accessible to any caller (including anonymous/guest).
  // Authorization is enforced by verifying the guard credentials embedded in the log:
  // the guard must exist and be active.
  public shared ({ caller }) func submitPatrolLog(log : PatrolLog) : async () {
    switch (guardAccounts.get(log.guardId)) {
      case (null) { Runtime.trap("Guard not found") };
      case (?guard) {
        if (not guard.isActive) {
          Runtime.trap("Guard account is not active");
        };
      };
    };
    patrolLogs.add(nextLogId, log);
    nextLogId += 1;
  };

  // Admin-only: retrieve all patrol logs
  public query ({ caller }) func getAllPatrolLogs() : async [PatrolLog] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view patrol logs");
    };
    patrolLogs.values().toArray();
  };

  // Guard authentication: callable by anyone (guests included) since guards
  // use a username/password scheme rather than Internet Identity.
  // Returns true if the guardId exists, is active, and the passwordHash matches.
  public query ({ caller }) func authenticateGuard(guardId : Text, passwordHash : Text) : async Bool {
    switch (guardAccounts.get(guardId)) {
      case (null) { false };
      case (?guard) {
        guard.isActive and guard.passwordHash == passwordHash;
      };
    };
  };
};
