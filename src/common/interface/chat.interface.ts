import { Types } from "mongoose";
import { IPost, IReaction } from "./post.interface.js";
import mongoose from "mongoose";
import { IUser } from "./user.interface.js";
import { ChatTypeEnum } from "../enum/chat.enum.js";

export interface IChat {

    participant: mongoose.Types.ObjectId[] | IUser[];
    createdBy: mongoose.Types.ObjectId | IUser;

    type: ChatTypeEnum
    //group
    groupName?: string;
    groupImage?: string;

    createdAt?: Date;
    updatedAt?: Date;

}
export interface IChatMessage {

    createdBy: mongoose.Types.ObjectId | IUser;

    chatId: mongoose.Types.ObjectId | IChat;
    messageId?: mongoose.Types.ObjectId | IChatMessage;

    attachment: string[];
    content?: string;

    reaction?: IReaction[];
    mentions?: mongoose.Types.ObjectId[] | IUser[];
    seenBy?: { at: Date, by: mongoose.Types.ObjectId | IUser }[];

    createdAt?: Date;
    updatedAt?: Date;

}
