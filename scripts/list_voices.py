import asyncio
import edge_tts

async def main():
    voices = await edge_tts.list_voices()
    es = [x for x in voices if x['Locale'].startswith('es-')]
    for x in es:
        print(f"{x['ShortName']} | {x['Gender']} | {x['Locale']} | {x['FriendlyName']}")

if __name__ == "__main__":
    asyncio.run(main())
