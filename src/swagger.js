import {Express, Request, Response} from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';
import { version } from 'package.json';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Address API',
            version: version,   
        },
        apis
    }
}