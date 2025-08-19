export abstract class HashRepository {
  abstract hashString(text: string): string
  abstract hashMatch(textSimpl: string, textCompare: string): Promise<boolean>
}