import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAchievementDto } from '../dto/create-achievement.dto';
import { UpdateAchievementDto } from '../dto/update-achievement.dto';
import { Achievement } from '../entities/achievement.entity';
import { ORDER_BY_ORDER_ASC } from 'src/core/utils/order.util';
import { ReorderDto } from '../../reorder/reorder.dto';
import { ReorderService } from '../../reorder/reorder.service';

@Injectable()
export class AchievementService {
  constructor(
    @InjectRepository(Achievement)
    private readonly achievementRepository: Repository<Achievement>,
    private readonly reorderService: ReorderService,
  ) {}

  async findAll(): Promise<Achievement[]> {
    const achievements = await this.achievementRepository.find({
      order: ORDER_BY_ORDER_ASC,
    });
    return achievements;
  }

  async findOne(id: number): Promise<Achievement> {
    const achievement = await this.achievementRepository.findOneByOrFail({
      id,
    });
    return achievement;
  }

  async create(
    createAchievementDto: CreateAchievementDto,
  ): Promise<Achievement> {
    return this.achievementRepository.save(createAchievementDto);
  }

  async update(
    id: number,
    updateAchievementDto: UpdateAchievementDto,
  ): Promise<Achievement> {
    const achievement = await this.achievementRepository.findOneByOrFail({
      id,
    });
    return this.achievementRepository.save({
      ...achievement,
      ...updateAchievementDto,
    });
  }

  async reorder(dto: ReorderDto): Promise<void> {    
    return this.reorderService.reorder(this.achievementRepository, dto.items);
  }

  async remove(id: number): Promise<void> {
    await this.achievementRepository.delete(id);
  }
}
