import { SUPPORTED_IMAGE_EXTENSION_LIST } from './config-sync/input-config-sync/inputField';

export const PROFILE_IMAGE_MIME_TYPES = SUPPORTED_IMAGE_EXTENSION_LIST.map((extension) => "image/" + extension);

export interface CallbackParam {
    callback:(() => void)
}

export enum CALLBACK_STATE {
    SUCCESS = 'SUCCESS',
    FAILURE = 'FAILURE',
    EXIT = 'EXIT',
    BACK = 'BACK',
    DELETE = 'DELETE',
    NONE = 'NONE'
}

export type React$Node = JSX.Element | null;