import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type StatusDocument = Status & Document;

@Schema({ timestamps: true })
export class Status {
    @Prop({ required: true, unique: true })
    trace_id: string;

    @Prop({ required: true })
    status: string;
}

export const StatusSchema = SchemaFactory.createForClass(Status);