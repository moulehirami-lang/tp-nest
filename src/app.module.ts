import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EtudiantsModule } from './etudiants/etudiants.module';
import { CoursModule } from './cours/cours.module';
import { CoursEtudiantModule } from './cours-etudiant/cours-etudiant.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqljs',
      location: 'database.sqlite',
      autoSave: true,
      autoLoadEntities: true,
      synchronize: true,
    }),
    EtudiantsModule,
    CoursModule,
    CoursEtudiantModule,
  ],
})
export class AppModule {}