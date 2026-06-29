import { Controller, Get, Post, Body, Param, Patch, UseGuards, Request } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('properties')
export class PropertiesController {
    constructor(private readonly propertiesService: PropertiesService) { }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() createPropertyDto: any, @Request() req) {
        return this.propertiesService.create(createPropertyDto, req.user.userId);
    }

    @Get()
    findAll() {
        return this.propertiesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.propertiesService.findOne(+id);
    }

    @UseGuards(AuthGuard('jwt'))
    @Patch(':id')
    update(@Param('id') id: string, @Body() updatePropertyDto: any) {
        return this.propertiesService.update(+id, updatePropertyDto);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get(':id/payments')
    getPayments(@Param('id') id: string) {
        return this.propertiesService.getPayments(+id);
    }
}
