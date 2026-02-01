import { AnnouncementListItem, CircleListItem, CircleAnnouncementListItem, CircleEventListItem } from "../TypesAndInterfaces/config-sync/api-type-sync/circle-types";
import { ContentListItem } from "../TypesAndInterfaces/config-sync/api-type-sync/content-types";
import { PrayerRequestCommentListItem, PrayerRequestListItem } from "../TypesAndInterfaces/config-sync/api-type-sync/prayer-request-types";
import { ProfileListItem, PartnerListItem } from "../TypesAndInterfaces/config-sync/api-type-sync/profile-types";
import { getDateDaysFuture, CircleStatusEnum } from "../TypesAndInterfaces/config-sync/input-config-sync/circle-field-config";
import { ContentTypeEnum, ContentSourceEnum } from "../TypesAndInterfaces/config-sync/input-config-sync/content-field-config";
import { PrayerRequestTagEnum } from "../TypesAndInterfaces/config-sync/input-config-sync/prayer-request-field-config";
import { PartnerStatusEnum } from "../TypesAndInterfaces/config-sync/input-config-sync/profile-field-config";



export interface DashboardData {
    announcementList:AnnouncementListItem[],
    contactList:ProfileListItem[],
    newPartnerList:PartnerListItem[],
    partnerList:PartnerListItem[],
    circleList:CircleListItem[],
    circleInviteList:CircleListItem[],
    circleAnnouncementList:CircleAnnouncementListItem[],
    circleEventList:CircleEventListItem[],
    newPrayerRequestList:PrayerRequestListItem[],
    prayerRequestCommentList:PrayerRequestCommentListItem[],
    recommendedContentList:ContentListItem[]
}


const dashboardData:DashboardData = {
    announcementList: [
        {
            announcementID: 1,
            message: "Please verify your email address to access all features.",
            startDate: getDateDaysFuture(-120).toISOString(),
            primaryAction: "Verify Email",
            alternativeAction: "Dismiss"
        },
        {
            announcementID: 2,
            message: "Your account has been reported. While under review, certain features may be restricted.",
            startDate: getDateDaysFuture(-1).toISOString()
        }
    ],

    contactList: [
        {
            userID: 2,
            firstName: "Sarah",
            displayName: "Sarah Thompson",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-female-4.jpg"
        },
        {
            userID: 3,
            firstName: "David",
            displayName: "David Miller",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-male-3.jpg"
        }
    ],

    newPartnerList: [
        {
            userID: 5,
            firstName: "Noah",
            displayName: "Noah Thompson",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-male-4.jpg",
            status: PartnerStatusEnum.PENDING_CONTRACT_PARTNER,
        },
        {
            userID: 4,
            firstName: "Emma",
            displayName: "Emma Jackson",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-female-3.jpg",
            status: PartnerStatusEnum.PENDING_CONTRACT_PARTNER
        }
    ],

    partnerList: [
        {
            userID: 4,
            firstName: "Amanda",
            displayName: "Amanda Jackson",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-female-1.jpg",
            status: PartnerStatusEnum.PARTNER
        },
        {
            userID: 5,
            firstName: "Brian",
            displayName: "Brian Lewis",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-male-2.jpg",
            status: PartnerStatusEnum.PARTNER,
        }
    ],

    circleList: [
        {
            circleID: 3,
            name: "Thrive Troupe",
            description: "A growth-oriented group centered on encouragement, accountability, and shared prayer. Participants focus on personal progress while supporting others on similar journeys. The circle promotes steady development in faith and life.",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg",
            status: CircleStatusEnum.MEMBER
        },
        {
            circleID: 4,
            name: "Prayer Partners",
            description: "A committed circle that meets around consistent prayer and spiritual support. Members stand with each other during challenges and milestones. The environment is steady, focused, and grounded in shared faith.",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-3.jpg",
            status: CircleStatusEnum.MEMBER
        }
    ],

    circleInviteList: [
        {
            circleID: 1,
            name: "Faith Leaders",
            description: "A network for local faith leaders to share wisdom, challenges, and support. Members collaborate to strengthen their communities through guidance and prayer. The circle builds unity among leaders serving similar missions.",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg",
            status: CircleStatusEnum.INVITE
        },
        {
            circleID: 2,
            name: "Community Builders",
            description: "A circle devoted to people actively serving and uplifting their neighborhoods. Members exchange ideas, resources, and encouragement to make a positive impact. The focus is consistent action paired with mutual support.",
            image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-3.jpg",
            status: CircleStatusEnum.INVITE
        },
    ],

    circleAnnouncementList: [
        {
            announcementID: 101,
            circleID: 1,
            message: "Men’s breakfast this Saturday at 8 AM — pancakes, prayer, and fellowship.",
            startDate: getDateDaysFuture(-30).toISOString()
        },
        {
            announcementID: 102,
            circleID: 2,
            message: "It is time for food, fellowship, and sunshine! Our annual church picnic will be held this Sunday at Riverside Park starting at 1 PM. Bring a blanket, your favorite dish to share, and a joyful spirit.",
            startDate: getDateDaysFuture(-14).toISOString()
        }
    ],

    circleEventList: [
        {
            eventID: 201,
            circleID: 1,
            name: "Fall Retreat",
            description: "A weekend retreat focused on rest, reflection, and renewal in community.",
            startDate: getDateDaysFuture(14).toISOString(),
            endDate: getDateDaysFuture(17).toISOString(),
            image: "https://www.themanual.com/wp-content/uploads/sites/9/2021/10/camping-in-the-fall.jpg"
        },
        {
            eventID: 202,
            circleID: 2,
            name: "Christmas Party & End of Semester Celebration",
            description: "A festive celebration to close out the semester with joy, food, and fellowship.",
            startDate: getDateDaysFuture(60).toISOString(),
            endDate: getDateDaysFuture(60).toISOString(),
            image: "https://uvmbored.com/wp-content/uploads/2022/12/throw-a-fun-christmas-party.jpg"
        }
    ],

    newPrayerRequestList: [
        {
            prayerRequestID: 301,
            requestorID: 6,
            requestorProfile: {
                userID: 6,
                firstName: "Michael",
                displayName: "Michael Rivera",
                image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-male-5.jpg"
            },
            topic: "Healing for my grandmother after surgery",
            description: "Please pray for a smooth recovery and complete healing for my grandmother after her recent surgery.",
            tagList: [PrayerRequestTagEnum.SELF, PrayerRequestTagEnum.FAMILY],
            prayerCountRecipient: 125,
            prayerCount: 125,
            createdDT: getDateDaysFuture(-20).toISOString(),
            modifiedDT: getDateDaysFuture(-20).toISOString()
        },
        {
            prayerRequestID: 302,
            requestorID: 7,
            requestorProfile: {
                userID: 7,
                firstName: "Lisa",
                displayName: "Lisa Nguyen",
                image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-female-2.jpg"
            },
            topic: "Guidance in career decisions",
            description: "I am seeking clear direction about my next career step. Please pray for wisdom and open doors.",
            tagList: [PrayerRequestTagEnum.SCHOOL, PrayerRequestTagEnum.GLOBAL],
            prayerCountRecipient: 0,
            prayerCount: 0,
            createdDT: getDateDaysFuture(-10).toISOString(),
            modifiedDT: getDateDaysFuture(-10).toISOString()
        }
    ],

    prayerRequestCommentList: [
        {
            commentID: 501,
            prayerRequestID: 301,
            commenterProfile: {
                userID: 2,
                firstName: "Sarah",
                displayName: "Sarah Thompson",
                image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-female-4.jpg"
            },
            message: "Praying for a smooth recovery and comfort for your grandmother and your whole family.",
            likeCount: 7,
            isLikedByRecipient: true,
            createdDT: getDateDaysFuture(-5).toISOString()
        },
        {
            commentID: 502,
            prayerRequestID: 301,
            commenterProfile: {
                userID: 3,
                firstName: "David",
                displayName: "David Miller",
                image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-male-3.jpg"
            },
            message: "I will be praying this week. Please keep us updated after her follow up appointment.",
            likeCount: 3,
            isLikedByRecipient: false,
            createdDT: getDateDaysFuture(-3).toISOString()
        },
        {
            commentID: 503,
            prayerRequestID: 302,
            commenterProfile: {
                userID: 5,
                firstName: "Brian",
                displayName: "Brian Lewis",
                image: "https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-male-2.jpg"
            },
            message: "Praying that God gives you clarity and peace as you make decisions about your career path.",
            likeCount: 1,
            isLikedByRecipient: false,
            createdDT: getDateDaysFuture(-2).toISOString()
        }
    ],

    recommendedContentList: [
        {
            contentID: 401,
            type: ContentTypeEnum.VIDEO,
            source: ContentSourceEnum.YOUTUBE,
            url: "https://www.youtube.com/watch?v=2RmTjEDK7iw",
            image: "http://i3.ytimg.com/vi/2RmTjEDK7iw/hqdefault.jpg",
            title: "How Daily Prayer Builds Resilience",
            description:
                "Practical tips and stories from people who have made prayer a daily habit. Discover how even small moments of reflection can create lasting change in emotional and spiritual health. This article highlights inspiring stories from people who have found strength through consistent prayer practice.",
            keywordList: ["Spiritual Growth", "Patience", "Daily Habits"],
            likeCount: 19,
            modifiedDT: getDateDaysFuture(-7).toISOString()
        },
        {
            contentID: 402,
            type: ContentTypeEnum.ARTICLE,
            source: ContentSourceEnum.CUSTOM,
            url: "https://example.com/the-power-of-community-prayer",
            image: "https://mounthopechurch.org/wp-content/uploads/2020/09/Prayer-Walk_1402x739.jpg",
            title: "The Power of Community Prayer",
            description:
                "Explore the transformative effects of praying together in groups. This article discusses the science and spirit behind communal prayer and offers ways to build stronger prayer circles.",
            keywordList: ["Community", "Faith", "Connection"],
            likeCount: 2755,
            modifiedDT: getDateDaysFuture(-3).toISOString()
        }
    ]
};

export default dashboardData;