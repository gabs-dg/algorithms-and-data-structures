export default function removeDuplicates(nums: number[]): number {
   let count: number = 0

   for (let i = 0; i < nums.length; i++) {
      if (nums[i] !== nums[i + 1]) {
         nums[count] = nums[i]
         count++
      }
   }

   console.log(nums)
   return count
}