declare module 'class-validator' {
  export function IsString(): PropertyDecorator;
  export function IsOptional(): PropertyDecorator;
  export function IsEnum(entity: object): PropertyDecorator;
  export function IsNumber(): PropertyDecorator;
  export function IsDateString(): PropertyDecorator;
}
