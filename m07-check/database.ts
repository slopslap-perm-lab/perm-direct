export interface Database {
  /** Runs any SQL statement. */
  run(statement: string): Promise<void>;
}
