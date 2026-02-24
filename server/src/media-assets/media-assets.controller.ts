import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
  UseInterceptors,
  UploadedFile,
  BadRequestException
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiConsumes,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { MediaAssetsService } from './media-assets.service';
import { UploadMediaAssetDto } from './dto/media-asset.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Media Assets')
@Controller('media-assets')
export class MediaAssetsController {
  constructor(private readonly mediaAssetsService: MediaAssetsService) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('athlete', 'coach', 'school_admin', 'federation_admin', 'system_admin')
  @ApiBearerAuth()
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload a media asset' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
        ownerType: { type: 'string', enum: ['athlete', 'facility', 'competition'] },
        ownerId: { type: 'string' },
        mediaType: { type: 'string', enum: ['image', 'video', 'document'] },
      },
    },
  })
  uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UploadMediaAssetDto,
    @CurrentUser('id') userId: string,
  ) {
    if (!file) {
      throw new BadRequestException('File is required');
    }
    
    // Convert local upload path to a public URL structure
    // Since NestJS will serve static files from root, we construct the path accessible via the network
    const fileUrl = `/uploads/${file.filename}`;
    
    return this.mediaAssetsService.create(dto, fileUrl, userId);
  }

  @Get()
  @ApiOperation({ summary: 'List all media assets globally' })
  @ApiQuery({ name: 'ownerType', required: false, enum: ['athlete', 'facility', 'competition'] })
  @ApiQuery({ name: 'ownerId', required: false })
  @ApiQuery({ name: 'mediaType', required: false, enum: ['image', 'video', 'document'] })
  findAll(
    @Query() pagination: PaginationDto,
    @Query('ownerType') ownerType?: string,
    @Query('ownerId') ownerId?: string,
    @Query('mediaType') mediaType?: string,
  ) {
    return this.mediaAssetsService.findAll(pagination, { ownerType, ownerId, mediaType });
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('system_admin', 'federation_admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a media asset' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.mediaAssetsService.remove(id);
  }
}
