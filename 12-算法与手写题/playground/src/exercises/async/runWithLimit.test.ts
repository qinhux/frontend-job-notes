import { runConcurrencyContract } from "../../contracts/runWithLimit.contract";
import { runWithLimit } from "./runWithLimit";

runConcurrencyContract(runWithLimit);
