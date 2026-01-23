import { app } from "@/app";
import { env } from "./env";

//This way we keep it dynamic
const PORT = env.PORT

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))