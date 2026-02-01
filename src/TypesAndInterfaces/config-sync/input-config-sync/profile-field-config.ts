/***** ONLY DEPENDENCY: ./inputField - Define all other types locally *****/

/***************************************
*    PROFILE TYPES AND DEPENDENCIES
****************************************/
//Note: enums must have matching values to cast (string as Enum) or define (Enum[string]) equally

export enum RoleEnum {
    REPORTED = 'REPORTED',                     // Restricted account pending administrative review for flagged behavior.
    INACTIVE = 'INACTIVE',                     // Permanently or indefinitely disabled account with no app access.
    DEMO_USER = 'DEMO_USER',                   // Temporary trial user with limited access.
    USER = 'USER',                             // Standard user role with access to mobile app features only.
    TEST_USER = 'TEST_USER',                   // Internal role for QA to stay separate from production users.
    CIRCLE_LEADER = 'CIRCLE_LEADER',           // Can create and manage small user groups (circles), including member approvals.
    CIRCLE_MANAGER = 'CIRCLE_MANAGER',         // Can create circles and manage profiles of users within their circles.
    CONTENT_APPROVER = 'CONTENT_APPROVER',     // Access to add content hosted on the application.
    DEVELOPER = 'DEVELOPER',                   // Full access to features; but not user data.
    ADMIN = 'ADMIN'                            // All access and privileges.
}

export const GENERAL_USER_ROLES:RoleEnum[] = [RoleEnum.USER, RoleEnum.TEST_USER, RoleEnum.DEMO_USER];

export enum UserSearchRefineEnum {
    ALL = 'ALL',                     //default search all fields
    ID = 'ID',                       //userID exact match
    NAME = 'NAME',                   //firstname, lastname, displayname
    EMAIL = 'EMAIL',
    NOTES = 'NOTES',
    LOCATION = 'LOCATION'
}

//Sync with DATABASE_PARTNER_STATUS_ENUM
export enum PartnerStatusEnum {
    PARTNER = 'PARTNER',
    PENDING_CONTRACT_BOTH = 'PENDING_CONTRACT_BOTH',
    PENDING_CONTRACT_USER = 'PENDING_CONTRACT_USER',
    PENDING_CONTRACT_PARTNER = 'PENDING_CONTRACT_PARTNER',
    ENDED = 'ENDED',
    FAILED = 'FAILED'
}
