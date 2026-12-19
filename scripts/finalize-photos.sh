set -e
OUT=public/photos
mkdir -p $OUT
pick() { # slug dir idx
  local slug=$1 dir=$2 idx=$3
  local f=$(ls $dir/${idx}_*.jpg 2>/dev/null | head -1)
  [ -z "$f" ] && f=$(ls $dir/*.jpg 2>/dev/null | head -1)
  [ -z "$f" ] && { echo "MISSING $slug"; return 0; }
  local w=1600
  [ "$slug" = "hero-prague" ] && w=2000
  convert "$f" -resize ${w}x -strip -interlace Plane -sampling-factor 4:2:0 -quality 82 "$OUT/$slug.jpg"
  echo "$slug <- $(basename $f)"
}
C=/tmp/cand; D=/tmp/cand2
for slug in acropolis austrian-alps belem-tower cat-architecture cat-cities cat-culture cat-history cat-nature charles-bridge cinque-terre colosseum country-belgium country-denmark country-hungary country-iceland country-ireland country-netherlands country-poland country-sweden country-uk culture-bavaria culture-flamenco culture-gothic culture-italian-food culture-scandinavia culture-vienna-cafe dolomites dubrovnik eiffel-tower extra-bern extra-black-forest extra-bruges extra-faroe extra-florence extra-lisbon extra-meteora extra-plitvice extra-porto extra-santorini extra-seville extra-vienna geirangerfjord hallstatt hero-dolomites hero-hallstatt hero-prague hero-venice lake-brienz lauterbrunnen lofoten neuschwanstein northern-lights norwegian-fjords region-central region-east region-north region-south region-west sagrada-familia schonbrunn story-andalusia story-german-castles story-greece story-swiss-village story-venice swiss-alps tuscany; do
  idx=1; dir=$C/$slug
  case $slug in
    colosseum|norwegian-fjords|lauterbrunnen|story-swiss-village|sagrada-familia|extra-black-forest|acropolis) idx=2;;
    extra-plitvice|culture-italian-food|lofoten|hero-hallstatt|northern-lights) idx=3;;
  esac
  case $slug in
    culture-scandinavia) dir=$D/culture-scandinavia; idx=2;;
    culture-bavaria) dir=$D/culture-bavaria; idx=2;;
    country-poland) dir=$D/country-poland; idx=1;;
    extra-vienna) dir=$D/extra-vienna; idx=1;;
  esac
  pick $slug $dir $idx
done
pick hero-panorama $D/hero-panorama 3
ls $OUT | wc -l
du -sh $OUT
