import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Status } from './status.schema';

@Injectable()
export class StatusService {
  constructor(
    @InjectModel(Status.name)
    private statusModel: Model<Status>,
  ) {}

  async upsertStatus(trace_id: string, status: string) {
    return this.statusModel.updateOne(
      { trace_id },
      { $set: { status } },
      { upsert: true },
    );
  }

  async getByTraceId(trace_id: string) {
    const record = await this.statusModel
      .findOne({ trace_id })

    if (!record) {
      throw new NotFoundException('Status not found');
    }

    return record;
  }
}
