//Creating a namespace to declare the user as atribute of the request
declare namespace Express {
  export interface Request {
    user?: {
      id: string
      role: string
    }
  }
}