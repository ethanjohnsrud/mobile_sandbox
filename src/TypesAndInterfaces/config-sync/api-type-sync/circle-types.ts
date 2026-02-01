/*********** ONLY DEPENDENCIES FROM DIRECTORY: /field-sync/ ***********/

import { CircleStatusEnum } from '../input-config-sync/circle-field-config'
import { PrayerRequestListItem } from './prayer-request-types'
import { ProfileListItem } from './profile-types'

/***********************************************************************
*                   CIRCLE TYPES                                       *
* Sync across all repositories: server, portal, mobile                 *
* Sever: Additional Types Declared in: 1-api/4-circle/circle-types.mts *
* Portal:                                                              *
* Mobile:                                                              *
************************************************************************/

export interface CircleListItem {
    circleID: number,
    name: string,
    description: string,
    image?: string,
    status?: CircleStatusEnum
}

export interface CircleAnnouncementCreateRequestBody {
    message: string,
    startDate: string,
    endDate: string,
}

export interface AnnouncementListItem {
    announcementID: number, 
    message?: string,
    startDate?: string,
    endDate?: string, 
    backgroundAction?: string,
    primaryAction?: string,
    alternativeAction?: string,
};

export interface CircleAnnouncementListItem extends AnnouncementListItem {
    circleID: number, 
};

export interface CircleEventListItem {
    eventID: number,
    circleID: number, 
    name: string,
    description: string,
    startDate: string,
    endDate: string,
    image?: string
}
