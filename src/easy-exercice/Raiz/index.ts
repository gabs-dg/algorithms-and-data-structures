export default function sqrtSimple(x: number): number {
   let i = 1
   let result: number

   while (i * i <= x) {
      i++
   }

   return Math.floor(i - 1);
}