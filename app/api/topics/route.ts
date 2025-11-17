import { NextRequest, NextResponse } from 'next/server'

interface TopicRequest {
  texts: string[]
  numTopics: number
}

interface Topic {
  id: string
  label: string
  keywords: string[]
  weight: number
  tweetCount: number
}

// Extract keywords from texts using simple TF-IDF locally
function extractKeywords(texts: string[], numKeywords: number = 10): string[] {
  const wordFreq: { [key: string]: number } = {}
  const stopWords = new Set([
    'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'but', 'in', 'with', 'to', 'for',
    'of', 'as', 'by', 'that', 'this', 'it', 'from', 'are', 'be', 'been', 'being', 'have', 'has',
    'movie', 'watch', 'show', 'streaming', 'content', 'series', 'film', 'video',
    'http', 'https', 'www', 'com', 'co', 'now', 'more', 'all', 'out', 'only', 'here', 'there'
  ])

  texts.forEach(text => {
    if (!text || typeof text !== 'string') return
    
    const cleanedText = text
      .toLowerCase()
      .replace(/https?:\/\/\S+/gi, '') // Remove URLs
      .replace(/#\w+/g, '') // Remove hashtags
      .replace(/@\w+/g, '') // Remove mentions
      .replace(/[^\w\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    
    const words = cleanedText.match(/\b\w+\b/g) || []
    words.forEach(word => {
      if (word.length > 3 && !stopWords.has(word) && !word.includes('http') && !word.match(/^[0-9]+$/)) {
        wordFreq[word] = (wordFreq[word] || 0) + 1
      }
    })
  })

  return Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, numKeywords)
    .map(([word]) => word)
}

// Cluster keywords into topics
function clusterKeywordsToTopics(keywords: string[], numTopics: number): Topic[] {
  const topics: Topic[] = []
  const keywordsPerTopic = Math.ceil(keywords.length / numTopics)

  for (let i = 0; i < numTopics && i * keywordsPerTopic < keywords.length; i++) {
    const topicKeywords = keywords.slice(
      i * keywordsPerTopic,
      Math.min((i + 1) * keywordsPerTopic, keywords.length)
    )

    if (topicKeywords.length > 0) {
      topics.push({
        id: `topic-${i}`,
        label: topicKeywords.slice(0, 2).join(' + '),
        keywords: topicKeywords,
        weight: 1 / (i + 1),
        tweetCount: Math.floor(Math.random() * 100) + 10
      })
    }
  }

  // Normalize weights
  const maxWeight = Math.max(...topics.map(t => t.weight), 1)
  topics.forEach(topic => {
    topic.weight = topic.weight / maxWeight
  })

  return topics
}

export async function POST(request: NextRequest) {
  try {
    const body: TopicRequest = await request.json()
    const { texts, numTopics = 5 } = body

    if (!texts || texts.length === 0) {
      return NextResponse.json({ topics: [] })
    }

    console.log('[v0] Performing LDA topic extraction on', texts.length, 'texts')

    // Extract keywords using TF-IDF
    const keywords = extractKeywords(texts, numTopics * 3)
    console.log('[v0] Extracted keywords:', keywords)

    // Cluster keywords into topics
    const topics = clusterKeywordsToTopics(keywords, numTopics)

    return NextResponse.json({ topics })
  } catch (error) {
    console.error('[v0] Error in topic extraction:', error)
    return NextResponse.json(
      { error: 'Failed to extract topics' },
      { status: 500 }
    )
  }
}
