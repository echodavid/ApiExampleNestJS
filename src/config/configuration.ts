export interface AppConfig {
    port: number;
    database: DatabaseConfig;
}

export interface DatabaseConfig {
    host: string;
    port: number;
    username: string;
    password: string;
    name: string;
    synchronize: boolean;
    type: string;
    logging: boolean;
}


export default (): AppConfig => ({
    port: Number(process.env.PORT) || 3000,
    database: {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        username: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || 'password',
        name: process.env.DB_DATABASE || 'productos_db',
        type: process.env.DB_TYPE || 'postgres',
        synchronize: process.env.DB_SYNCHRONIZE === 'true' || true,
        logging: process.env.DB_LOGGING === 'true' || false,
    },
});
