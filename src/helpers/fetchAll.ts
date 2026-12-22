export async function fetchAll (fn: (meta: { pageNumber: number, pageSize: number}) => any) {
  const meta = {
    pageSize: 100,
    pageNumber: 1
  }

  const { data } = await fn(meta)
  const results = [...data.data]
  const total = data?.meta?.page?.total ?? 0

  while (results.length < total) {
    meta.pageNumber++
    const { data: newData } = await fn(meta)

    if (!newData?.data?.length) {
      break
    }

    results.push(...newData.data)
  }

  return results
}
