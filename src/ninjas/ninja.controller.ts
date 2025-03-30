import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post, Put, Query, UseGuards, ValidationPipe } from '@nestjs/common';
import { CreateNinjaDto } from './dto/create-ninja.dto';
import { UpdateNinjaDto } from './dto/update-ninja.dto';
import { NinjaService } from './ninja.service';
import { BeltGuard } from 'src/belt/belt.guard';

@Controller('ninja')
export class NinjaController {
    constructor(private readonly ninjaService: NinjaService) { }

// GET/ninjas?weapon=fast ---> []
@Get()
getNinjas(@Query('weapon') weapon: 'stars' | 'nunchucks') {
    // const service = new NinjaService();
    return this.ninjaService.getNinjas(weapon)
}

// GET/ninjas/:id ---> {...}
@Get(':id')
getOneNinja(@Param('id', ParseIntPipe) id: number) {
    try {
        return this.ninjaService.getNinja(id);
    } catch (error) {
        throw new NotFoundException();
    }
}

// POST/ninjas
@Post()
@UseGuards(BeltGuard)
createNinja(@Body(new ValidationPipe()) createNinjaDto: CreateNinjaDto ) {
    return this.ninjaService.createNinja(createNinjaDto);
}

// PUT/ninjas/:id ---> {...}
@Put(':id')
updateNinja(@Param('id') id: string, @Body() updateNinjaDto: UpdateNinjaDto) {
    return this.ninjaService.updateNinja(+id, updateNinjaDto);
}

// DELETE/ninjas/:id --->
@Delete(':id')
removeNinja(@Param('id') id: string) {
    return this.ninjaService.removeNinja(+id)
}

}

