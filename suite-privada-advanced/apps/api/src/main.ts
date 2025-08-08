import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app.module';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  app.use(helmet());
  app.use(cookieParser());
  app.enableCors({
    origin: config.get('API_CORS_ORIGIN') || 'http://localhost:3000',
    credentials: true,
  });

  const docConfig = new DocumentBuilder()
    .setTitle('Suite Privada API')
    .setDescription('Docs')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, docConfig);
  SwaggerModule.setup('docs', app, document);

  const port = config.get('API_PORT') || 3001;
  await app.listen(port);
  console.log(`API on :${port}`);
}
bootstrap();
